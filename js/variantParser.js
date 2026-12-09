/**
 * Pure Logic Engine for Variant Resolution, Coordinate Interval Mapping,
 * Safe In-Browser SQL Filtering, and Triage Report Serialization.
 *
 * Zero DOM dependencies (runs identically in browsers and automated harnesses).
 */

export function normalizeQuery(raw) {
  return String(raw ?? '').trim();
}

export function normalizeChrom(rawChrom) {
  const cleaned = String(rawChrom ?? '').trim().toLowerCase().replace(/^chr/, '');
  if (!cleaned) return '';
  if (cleaned === 'x') return 'chrX';
  if (cleaned === 'y') return 'chrY';
  if (cleaned === 'm' || cleaned === 'mt') return 'chrM';
  if (/^\d+$/.test(cleaned)) return `chr${cleaned}`;
  return `chr${cleaned.toUpperCase()}`;
}

/**
 * Parses GRCh38 genomic coordinate strings in common formats:
 *   - chr1:11124516:G>A
 *   - 1:11,124,516:G>A
 *   - chr1:11124516-G-A
 *   - chr1:11124516
 *   - chr1:11124516-11124600
 */
export function parseCoordinate(rawQuery) {
  const q = normalizeQuery(rawQuery);
  if (!q) return null;

  const noCommas = q.replace(/,/g, '');
  const fullVariantMatch = noCommas.match(
    /^(?:chr)?(\d{1,2}|[xyXY]|[mM][tT]?)[:\-\s]+(\d+)(?:[:\-\s]+([ACGTacgt]+)\s*(?:>|\/|:|-)\s*([ACGTacgt]+))?$/
  );
  if (fullVariantMatch) {
    const chrom = normalizeChrom(fullVariantMatch[1]);
    const pos = Number.parseInt(fullVariantMatch[2], 10);
    const ref = fullVariantMatch[3] ? fullVariantMatch[3].toUpperCase() : null;
    const alt = fullVariantMatch[4] ? fullVariantMatch[4].toUpperCase() : null;
    if (!Number.isFinite(pos) || pos <= 0) return null;
    return {
      chrom,
      pos,
      endPos: pos,
      ref,
      alt,
      formatted: ref && alt ? `${chrom}:${pos}:${ref}>${alt}` : `${chrom}:${pos}`,
    };
  }

  const rangeMatch = noCommas.match(
    /^(?:chr)?(\d{1,2}|[xyXY]|[mM][tT]?)[:\s]+(\d+)\s*[-–]\s*(\d+)$/
  );
  if (rangeMatch) {
    const chrom = normalizeChrom(rangeMatch[1]);
    const startPos = Number.parseInt(rangeMatch[2], 10);
    const endPos = Number.parseInt(rangeMatch[3], 10);
    if (!Number.isFinite(startPos) || !Number.isFinite(endPos) || startPos <= 0) return null;
    return {
      chrom,
      pos: Math.min(startPos, endPos),
      endPos: Math.max(startPos, endPos),
      ref: null,
      alt: null,
      formatted: `${chrom}:${Math.min(startPos, endPos)}-${Math.max(startPos, endPos)}`,
    };
  }

  return null;
}

function foldToken(value) {
  return String(value ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '');
}

/**
 * Resolves an omnibox query against the 14-gene / 18-variant dataset.
 */
export function resolveOmniboxQuery(rawQuery, data) {
  const query = normalizeQuery(rawQuery);
  const genes = data?.genes ?? [];
  const variants = data?.variants ?? [];
  const genesBySymbol = new Map(genes.map((g) => [g.symbol, g]));

  if (!query) {
    return {
      ok: false,
      matchType: 'empty',
      gene: null,
      variant: null,
      parsedCoord: null,
      message: 'Enter a gene symbol, rsID, HGVS expression, or GRCh38 coordinate.',
    };
  }

  const qLower = query.toLowerCase();
  const qFold = foldToken(query);

  // 1. Check GRCh38 genomic coordinate first
  const parsedCoord = parseCoordinate(query);
  if (parsedCoord) {
    // Exact allele or position match in curated 18 variants
    const posMatches = variants.filter(
      (v) => v.chrom === parsedCoord.chrom && v.pos === parsedCoord.pos
    );
    if (posMatches.length > 0) {
      let exact = posMatches[0];
      let alleleMatched = true;
      if (parsedCoord.ref && parsedCoord.alt) {
        const refAltMatch = posMatches.find(
          (v) => v.ref === parsedCoord.ref && v.alt === parsedCoord.alt
        );
        if (refAltMatch) {
          exact = refAltMatch;
        } else {
          alleleMatched = false;
        }
      }
      const gene = genesBySymbol.get(exact.gene) ?? null;
      if (alleleMatched) {
        return {
          ok: true,
          matchType: 'exact-coordinate-variant',
          gene,
          variant: exact,
          parsedCoord,
          message: `Exact GRCh38 benchmark match: ${exact.gene} ${exact.hgvsP} (${exact.grch38Coord}, ${exact.clinicalSignificance}).`,
        };
      }
      if (gene) {
        return {
          ok: true,
          matchType: 'novel-coordinate-in-gene',
          gene,
          variant: null,
          parsedCoord,
          message: `Novel allele ${parsedCoord.formatted} falls at known hotspot position inside ${gene.symbol} (${gene.chrom}:${gene.start.toLocaleString()}–${gene.end.toLocaleString()}, ${gene.strand} strand). Displaying gene-level triage & expression.`,
        };
      }
    }

    // Novel coordinate falling inside any indexed gene's GRCh38 [start, end]
    const geneIntervalMatch = genes.find(
      (g) =>
        g.chrom === parsedCoord.chrom &&
        parsedCoord.pos <= g.end &&
        parsedCoord.endPos >= g.start
    );
    if (geneIntervalMatch) {
      return {
        ok: true,
        matchType: 'novel-coordinate-in-gene',
        gene: geneIntervalMatch,
        variant: null,
        parsedCoord,
        message: `Novel GRCh38 locus ${parsedCoord.formatted} mapped inside ${geneIntervalMatch.symbol} (${geneIntervalMatch.chrom}:${geneIntervalMatch.start.toLocaleString()}–${geneIntervalMatch.end.toLocaleString()}, ${geneIntervalMatch.strand} strand, ${geneIntervalMatch.transcript}).`,
      };
    }

    return {
      ok: false,
      matchType: 'out-of-panel-coordinate',
      gene: null,
      variant: null,
      parsedCoord,
      message: `GRCh38 coordinate ${parsedCoord.formatted} falls outside the 14 curated neurogenetic gene intervals. Try chr1:11124516:G>A (MTOR) or chr1:11150000:C>T (novel MTOR locus).`,
    };
  }

  // 2. Exact variant ID, rsID, HGVS p./c., or alias match
  for (const v of variants) {
    const candidates = [
      v.id,
      v.rsid,
      v.hgvsP,
      v.alias,
      v.hgvsC,
      v.hgvsC.split(' ')[0],
      `${v.gene} ${v.hgvsP}`,
      `${v.gene} ${v.alias}`,
      `${v.gene}:${v.hgvsC.split(' ')[0]}`,
    ].filter(Boolean);

    if (candidates.some((cand) => foldToken(cand) === qFold)) {
      const gene = genesBySymbol.get(v.gene) ?? null;
      return {
        ok: true,
        matchType: 'exact-variant-identifier',
        gene,
        variant: v,
        parsedCoord: null,
        message: `Resolved "${query}" to benchmark variant ${v.gene} ${v.hgvsP} (${v.grch38Coord}, ${v.clinicalSignificance}).`,
      };
    }
  }

  // 3. Exact gene symbol match
  const exactGene = genes.find((g) => g.symbol.toLowerCase() === qLower);
  if (exactGene) {
    const firstVar = variants.find((v) => v.gene === exactGene.symbol) ?? null;
    return {
      ok: true,
      matchType: 'gene-symbol',
      gene: exactGene,
      variant: firstVar,
      parsedCoord: null,
      message: `Loaded gene ${exactGene.symbol} (${exactGene.name}, ${exactGene.chrom}:${exactGene.start.toLocaleString()}–${exactGene.end.toLocaleString()}, ${exactGene.transcript}).`,
    };
  }

  // 4. Hotspot alias inside gene (e.g. L1460P -> MTOR)
  for (const g of genes) {
    for (const hs of g.mosaicHotspots ?? []) {
      const hsTokens = [hs.hgvsP, hs.alias, hs.hgvsC, `${g.symbol} ${hs.alias}`, `${g.symbol} ${hs.hgvsP}`];
      if (hsTokens.some((tok) => foldToken(tok) === qFold)) {
        const fallbackVar = variants.find((v) => v.gene === g.symbol) ?? null;
        return {
          ok: true,
          matchType: 'gene-hotspot',
          gene: g,
          variant: fallbackVar,
          parsedCoord: null,
          message: `Matched curated hotspot ${hs.hgvsP} (${hs.hgvsC}, ${hs.domain}) in ${g.symbol}. Showing ${g.symbol} brain expression, BrainSpan trajectory, and somatic mosaicism triage.`,
        };
      }
    }
  }

  // 5. Partial substring match across variants or genes
  const partialVariant = variants.find((v) =>
    [v.hgvsP, v.alias, v.hgvsC, v.rsid, v.clinicalNote]
      .filter(Boolean)
      .some((field) => field.toLowerCase().includes(qLower))
  );
  if (partialVariant) {
    const gene = genesBySymbol.get(partialVariant.gene) ?? null;
    return {
      ok: true,
      matchType: 'partial-variant-match',
      gene,
      variant: partialVariant,
      parsedCoord: null,
      message: `Matched "${query}" to ${partialVariant.gene} ${partialVariant.hgvsP} (${partialVariant.grch38Coord}).`,
    };
  }

  const partialGene = genes.find(
    (g) =>
      g.symbol.toLowerCase().includes(qLower) ||
      g.name.toLowerCase().includes(qLower) ||
      g.phenotype.toLowerCase().includes(qLower)
  );
  if (partialGene) {
    const firstVar = variants.find((v) => v.gene === partialGene.symbol) ?? null;
    return {
      ok: true,
      matchType: 'partial-gene-match',
      gene: partialGene,
      variant: firstVar,
      parsedCoord: null,
      message: `Matched "${query}" to ${partialGene.symbol} — ${partialGene.phenotype}.`,
    };
  }

  return {
    ok: false,
    matchType: 'not-found',
    gene: null,
    variant: null,
    parsedCoord: null,
    message: `No curated gene, variant, or GRCh38 interval matched "${query}". Try MTOR, rs63750537, p.Ser2215Phe, IVS10+16C>T, rs2071421, or chr1:11150000:C>T.`,
  };
}

// ---------------------------------------------------------------------------
// Safe In-Browser SQL Filter Engine (Recursive Descent Parser, Zero eval)
// ---------------------------------------------------------------------------

function tokenizeSql(input) {
  const tokens = [];
  let i = 0;
  const n = input.length;

  while (i < n) {
    const ch = input[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }
    if (ch === ',' || ch === '(' || ch === ')' || ch === '*') {
      tokens.push({ type: ch, value: ch });
      i += 1;
      continue;
    }
    const two = input.slice(i, i + 2);
    if (two === '<=' || two === '>=' || two === '!=' || two === '<>' || two === '==') {
      tokens.push({ type: 'OP', value: two });
      i += 2;
      continue;
    }
    if (ch === '=' || ch === '<' || ch === '>') {
      tokens.push({ type: 'OP', value: ch });
      i += 1;
      continue;
    }
    if (ch === "'" || ch === '"') {
      const quote = ch;
      i += 1;
      let str = '';
      while (i < n) {
        if (input[i] === '\\' && i + 1 < n) {
          str += input[i + 1];
          i += 2;
          continue;
        }
        if (input[i] === quote) {
          if (input[i + 1] === quote) {
            str += quote;
            i += 2;
            continue;
          }
          i += 1;
          break;
        }
        str += input[i];
        i += 1;
      }
      tokens.push({ type: 'STRING', value: str });
      continue;
    }
    if (/[0-9]/.test(ch) || (ch === '-' && /[0-9]/.test(input[i + 1] ?? ''))) {
      const numMatch = input.slice(i).match(/^-?\d+(?:\.\d+)?/);
      if (numMatch) {
        tokens.push({ type: 'NUMBER', value: Number.parseFloat(numMatch[0]) });
        i += numMatch[0].length;
        continue;
      }
    }
    if (/[A-Za-z_]/.test(ch)) {
      const idMatch = input.slice(i).match(/^[A-Za-z_][A-Za-z0-9_.]*/);
      if (idMatch) {
        const word = idMatch[0];
        const upper = word.toUpperCase();
        if (upper === 'TRUE') {
          tokens.push({ type: 'BOOLEAN', value: true });
        } else if (upper === 'FALSE') {
          tokens.push({ type: 'BOOLEAN', value: false });
        } else if (
          ['SELECT', 'FROM', 'WHERE', 'AND', 'OR', 'NOT', 'LIKE', 'IN', 'ORDER', 'BY', 'ASC', 'DESC'].includes(
            upper
          )
        ) {
          tokens.push({ type: 'KW', value: upper });
        } else {
          tokens.push({ type: 'IDENT', value: word });
        }
        i += word.length;
        continue;
      }
    }
    throw new Error(`Unexpected character '${ch}' near position ${i + 1}`);
  }
  return tokens;
}

function getRowField(variant, gene, domainsById, rawField) {
  const key = rawField.toLowerCase().replace(/^[a-z]+\./, '');
  const constraint = gene?.constraint ?? {};
  const domainName = domainsById.get(variant.domainId)?.name ?? variant.domainId;

  switch (key) {
    case 'id':
    case 'variant_id':
      return variant.id;
    case 'gene':
    case 'symbol':
      return variant.gene;
    case 'domain':
      return domainName;
    case 'domain_id':
      return variant.domainId;
    case 'hgvs':
    case 'hgvs_p':
    case 'protein':
      return variant.hgvsP;
    case 'alias':
      return variant.alias;
    case 'hgvs_c':
    case 'cdna':
      return variant.hgvsC;
    case 'transcript':
      return variant.transcript;
    case 'chrom':
    case 'chr':
      return variant.chrom;
    case 'pos':
      return variant.pos;
    case 'coord':
    case 'grch38_coord':
      return variant.grch38Coord;
    case 'rsid':
      return variant.rsid ?? '';
    case 'clinvar_id':
    case 'clinvar_variation_id':
      return variant.clinvarVariationId ?? '';
    case 'significance':
    case 'clinical_significance':
    case 'clinvar':
      return variant.clinicalSignificance;
    case 'stars':
    case 'review_stars':
      return variant.reviewStars;
    case 'mosaic':
    case 'is_mosaic':
      return Boolean(variant.isMosaic);
    case 'sqtl':
    case 'sqtl_flag':
      return Boolean(variant.sqtlFlag);
    case 'qtl_nes':
    case 'nes':
      return Number(variant.qtlNes ?? 0);
    case 'qtl_signal':
      return variant.qtlSignal ?? '';
    case 'vaf':
    case 'vaf_range':
      return variant.vafRange ?? '';
    case 'pli':
      return Number(constraint.pli ?? 0);
    case 'loeuf':
      return Number(constraint.loeuf ?? 1);
    case 'misz':
    case 'mis_z':
      return Number(constraint.misZ ?? 0);
    default:
      throw new Error(`Unknown SQL column '${rawField}'. Supported: gene, domain, significance, stars, mosaic, sqtl, pli, loeuf, misz, qtl_nes, chrom, pos, rsid, hgvs_p, hgvs_c.`);
  }
}

function sqlLikeMatch(value, pattern) {
  const escaped = String(pattern)
    .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    .replace(/%/g, '.*')
    .replace(/_/g, '.');
  const regex = new RegExp(`^${escaped}$`, 'i');
  return regex.test(String(value ?? ''));
}

function compareValues(left, op, right) {
  const normalizedOp = op === '==' ? '=' : op === '<>' ? '!=' : op;
  if (typeof left === 'boolean' || typeof right === 'boolean') {
    const lb = typeof left === 'boolean' ? left : String(left).toLowerCase() === 'true';
    const rb = typeof right === 'boolean' ? right : String(right).toLowerCase() === 'true';
    if (normalizedOp === '=') return lb === rb;
    if (normalizedOp === '!=') return lb !== rb;
    throw new Error(`Operator '${op}' cannot compare boolean values.`);
  }
  if (typeof left === 'number' && typeof right === 'number') {
    if (normalizedOp === '=') return left === right;
    if (normalizedOp === '!=') return left !== right;
    if (normalizedOp === '<') return left < right;
    if (normalizedOp === '<=') return left <= right;
    if (normalizedOp === '>') return left > right;
    if (normalizedOp === '>=') return left >= right;
  }
  const ls = String(left ?? '').toLowerCase();
  const rs = String(right ?? '').toLowerCase();
  if (normalizedOp === '=') return ls === rs;
  if (normalizedOp === '!=') return ls !== rs;
  if (normalizedOp === '<') return ls < rs;
  if (normalizedOp === '<=') return ls <= rs;
  if (normalizedOp === '>') return ls > rs;
  if (normalizedOp === '>=') return ls >= rs;
  return false;
}

/**
 * Evaluates a SQL-style filter string (either full `SELECT ... WHERE ...` or raw `WHERE` clause).
 */
export function evaluateSqlFilter(rawSql, data) {
  const sql = normalizeQuery(rawSql);
  const variants = data?.variants ?? [];
  const genesBySymbol = new Map((data?.genes ?? []).map((g) => [g.symbol, g]));
  const domainsById = new Map((data?.domains ?? []).map((d) => [d.id, d]));

  if (!sql) {
    return {
      ok: true,
      rows: [...variants],
      error: null,
      normalizedSql: 'SELECT * FROM variants',
    };
  }

  try {
    const tokens = tokenizeSql(sql);
    let idx = 0;
    const peek = () => tokens[idx] ?? null;
    const consume = () => tokens[idx++];

    // Optional SELECT ... FROM <table> prefix
    if (peek()?.type === 'KW' && peek().value === 'SELECT') {
      consume();
      while (peek() && !(peek().type === 'KW' && (peek().value === 'FROM' || peek().value === 'WHERE' || peek().value === 'ORDER'))) {
        consume();
      }
      if (peek()?.type === 'KW' && peek().value === 'FROM') {
        consume();
        if (peek()?.type === 'IDENT') consume();
      }
    }
    if (peek()?.type === 'KW' && peek().value === 'WHERE') {
      consume();
    }

    function parseOr() {
      let node = parseAnd();
      while (peek()?.type === 'KW' && peek().value === 'OR') {
        consume();
        const right = parseAnd();
        node = { type: 'OR', left: node, right };
      }
      return node;
    }

    function parseAnd() {
      let node = parseNot();
      while (peek()?.type === 'KW' && peek().value === 'AND') {
        consume();
        const right = parseNot();
        node = { type: 'AND', left: node, right };
      }
      return node;
    }

    function parseNot() {
      if (peek()?.type === 'KW' && peek().value === 'NOT') {
        consume();
        return { type: 'NOT', child: parseNot() };
      }
      return parsePrimary();
    }

    function parseLiteral() {
      const tok = consume();
      if (!tok || !['STRING', 'NUMBER', 'BOOLEAN', 'IDENT'].includes(tok.type)) {
        throw new Error('Expected literal value in SQL expression.');
      }
      return tok.value;
    }

    function parsePrimary() {
      const tok = peek();
      if (!tok) {
        throw new Error('Unexpected end of SQL expression.');
      }
      if (tok.type === '(') {
        consume();
        const inner = parseOr();
        if (peek()?.type !== ')') {
          throw new Error('Missing closing parenthesis ")" in SQL query.');
        }
        consume();
        return inner;
      }

      if (tok.type !== 'IDENT') {
        throw new Error(`Expected column name, found '${tok.value}'.`);
      }
      const field = consume().value;
      const next = peek();
      if (!next) {
        // Bare boolean column e.g. `mosaic`
        return { type: 'CMP', field, op: '=', value: true };
      }
      if (next.type === 'KW' && next.value === 'NOT') {
        consume();
        const afterNot = peek();
        if (afterNot?.type === 'KW' && afterNot.value === 'LIKE') {
          consume();
          const pat = parseLiteral();
          return { type: 'NOT', child: { type: 'LIKE', field, pattern: pat } };
        }
        if (afterNot?.type === 'KW' && afterNot.value === 'IN') {
          consume();
          return { type: 'NOT', child: parseInList(field) };
        }
        throw new Error('Expected LIKE or IN after NOT.');
      }
      if (next.type === 'KW' && next.value === 'LIKE') {
        consume();
        const pat = parseLiteral();
        return { type: 'LIKE', field, pattern: pat };
      }
      if (next.type === 'KW' && next.value === 'IN') {
        consume();
        return parseInList(field);
      }
      if (next.type === 'OP') {
        const op = consume().value;
        const val = parseLiteral();
        return { type: 'CMP', field, op, value: val };
      }
      if (next.type === 'KW' && ['AND', 'OR'].includes(next.value)) {
        return { type: 'CMP', field, op: '=', value: true };
      }
      if (next.type === ')') {
        return { type: 'CMP', field, op: '=', value: true };
      }
      throw new Error(`Unsupported operator '${next.value}' after column '${field}'.`);
    }

    function parseInList(field) {
      if (peek()?.type !== '(') {
        throw new Error('Expected "(" after IN.');
      }
      consume();
      const values = [];
      while (peek() && peek().type !== ')') {
        values.push(parseLiteral());
        if (peek()?.type === ',') consume();
      }
      if (peek()?.type !== ')') {
        throw new Error('Missing closing ")" for IN list.');
      }
      consume();
      return { type: 'IN', field, values };
    }

    let whereAst = null;
    if (peek() && !(peek().type === 'KW' && peek().value === 'ORDER')) {
      whereAst = parseOr();
    }

    let orderBy = null;
    if (peek()?.type === 'KW' && peek().value === 'ORDER') {
      consume();
      if (peek()?.type === 'KW' && peek().value === 'BY') consume();
      const orderCol = peek();
      if (!orderCol || orderCol.type !== 'IDENT') {
        throw new Error('Expected column name after ORDER BY.');
      }
      consume();
      let dir = 'ASC';
      if (peek()?.type === 'KW' && (peek().value === 'ASC' || peek().value === 'DESC')) {
        dir = consume().value;
      }
      orderBy = { field: orderCol.value, dir };
    }

    if (idx < tokens.length) {
      throw new Error(`Unexpected trailing SQL token '${tokens[idx].value}'.`);
    }

    function evalAst(node, variant) {
      if (!node) return true;
      const gene = genesBySymbol.get(variant.gene);
      switch (node.type) {
        case 'AND':
          return evalAst(node.left, variant) && evalAst(node.right, variant);
        case 'OR':
          return evalAst(node.left, variant) || evalAst(node.right, variant);
        case 'NOT':
          return !evalAst(node.child, variant);
        case 'LIKE':
          return sqlLikeMatch(getRowField(variant, gene, domainsById, node.field), node.pattern);
        case 'IN': {
          const val = String(getRowField(variant, gene, domainsById, node.field)).toLowerCase();
          return node.values.some((item) => String(item).toLowerCase() === val);
        }
        case 'CMP':
          return compareValues(
            getRowField(variant, gene, domainsById, node.field),
            node.op,
            node.value
          );
        default:
          return true;
      }
    }

    const filtered = variants.filter((v) => evalAst(whereAst, v));

    if (orderBy) {
      filtered.sort((a, b) => {
        const va = getRowField(a, genesBySymbol.get(a.gene), domainsById, orderBy.field);
        const vb = getRowField(b, genesBySymbol.get(b.gene), domainsById, orderBy.field);
        let cmp = 0;
        if (typeof va === 'number' && typeof vb === 'number') {
          cmp = va - vb;
        } else {
          cmp = String(va).localeCompare(String(vb));
        }
        return orderBy.dir === 'DESC' ? -cmp : cmp;
      });
    }

    return {
      ok: true,
      rows: filtered,
      error: null,
      normalizedSql: sql,
    };
  } catch (err) {
    return {
      ok: false,
      rows: [],
      error: err instanceof Error ? err.message : String(err),
      normalizedSql: sql,
    };
  }
}

export function variantsToTsv(variants, data) {
  const domainsById = new Map((data?.domains ?? []).map((d) => [d.id, d.name]));
  const genesBySymbol = new Map((data?.genes ?? []).map((g) => [g.symbol, g]));

  const headers = [
    'variant_id',
    'gene',
    'domain',
    'hgvs_p',
    'hgvs_c',
    'transcript',
    'chrom',
    'pos',
    'ref',
    'alt',
    'grch38_coord',
    'rsid',
    'clinvar_variation_id',
    'clinical_significance',
    'review_stars',
    'review_status',
    'is_mosaic',
    'vaf_range',
    'sqtl_flag',
    'qtl_nes',
    'qtl_signal',
    'pli',
    'loeuf',
    'mis_z',
  ];

  const clean = (v) =>
    String(v ?? '')
      .replace(/[\t\r\n]+/g, ' ')
      .trim();

  const lines = [headers.join('\t')];
  for (const varItem of variants) {
    const gene = genesBySymbol.get(varItem.gene) ?? {};
    const c = gene.constraint ?? {};
    lines.push(
      [
        varItem.id,
        varItem.gene,
        domainsById.get(varItem.domainId) ?? varItem.domainId,
        varItem.hgvsP,
        varItem.hgvsC,
        varItem.transcript ?? gene.transcript,
        varItem.chrom,
        varItem.pos,
        varItem.ref,
        varItem.alt,
        varItem.grch38Coord,
        varItem.rsid ?? '',
        varItem.clinvarVariationId ?? '',
        varItem.clinicalSignificance,
        varItem.reviewStars,
        varItem.reviewStatus,
        varItem.isMosaic ? 'true' : 'false',
        varItem.vafRange ?? '',
        varItem.sqtlFlag ? 'true' : 'false',
        varItem.qtlNes ?? 0,
        varItem.qtlSignal ?? '',
        c.pli ?? '',
        c.loeuf ?? '',
        c.misZ ?? '',
      ]
        .map(clean)
        .join('\t')
    );
  }
  return `${lines.join('\n')}\n`;
}

export function generateMarkdownTriageReport(gene, variant, data, parsedCoord = null) {
  if (!gene) return '# NeuroVUS-Explorer Triage Report\n\nNo gene selected.\n';

  const domainsById = new Map((data?.domains ?? []).map((d) => [d.id, d.name]));
  const regions = data?.brainRegions ?? [];
  const sortedRegions = [...regions].sort(
    (a, b) =>
      (gene.expressionByRegion?.[b.name]?.log2TpmPlus1 ?? 0) -
      (gene.expressionByRegion?.[a.name]?.log2TpmPlus1 ?? 0)
  );
  const topRegions = sortedRegions.slice(0, 5);
  const thalamus = gene.expressionByRegion?.['Thalamus'];

  const lines = [
    `# NeuroVUS-Explorer Variant & Gene Triage Report`,
    ``,
    `> **Research & Educational Use Only (Non-SaMD).** Zero PHI stored or transmitted.`,
    `> **Dataset Sync:** ${data?.metadata?.lastSyncedDisplay ?? 'Curated Baseline'} (${data?.metadata?.genomeBuild ?? 'GRCh38'})`,
    ``,
    `## 1. Active Target Summary`,
    `- **Gene:** ${gene.symbol} — ${gene.name} (\`${gene.ensemblId}\`, \`${gene.transcript}\`)`,
    `- **GRCh38 Locus:** \`${gene.chrom}:${gene.start}–${gene.end}\` (${gene.strand} strand)`,
    `- **Clinical Domain:** ${domainsById.get(gene.domainId) ?? gene.domainId}`,
    `- **Phenotype & Mechanism:** ${gene.phenotype} — ${gene.mechanism}`,
  ];

  if (variant) {
    lines.push(
      `- **Selected Variant:** \`${variant.hgvsP}\` (\`${variant.hgvsC}\`, \`${variant.grch38Coord}\`${variant.rsid ? `, ${variant.rsid}` : ''})`,
      `- **ClinVar Classification:** ${variant.clinicalSignificance} (${variant.reviewStars}/4 stars; ${variant.reviewStatus})`,
      `- **Mosaicism / VAF Context:** ${variant.isMosaic ? 'YES — ' : ''}${variant.vafRange}`,
      `- **Variant Clinical Note:** ${variant.clinicalNote}`
    );
  } else if (parsedCoord) {
    lines.push(
      `- **Queried Novel Locus:** \`${parsedCoord.formatted}\` (mapped within ${gene.symbol} gene interval)`
    );
  } else {
    lines.push(`- **Mode:** Gene-Level Anatomical, Developmental & Constraint Triage`);
  }

  lines.push(
    ``,
    `## 2. gnomAD v4 Constraint & Somatic / Diagnostic Caveat`,
    `- **pLI:** ${gene.constraint.pli.toFixed(2)} | **LOEUF:** ${gene.constraint.loeuf.toFixed(2)} | **Missense Z:** ${gene.constraint.misZ.toFixed(2)}`,
    `- **Constraint Interpretation:** ${gene.constraint.interpretation}`,
    `- **Triage Caveat (${gene.mosaicism.caveatBadge}):** ${gene.mosaicism.triageAlert}`,
    ``,
    `## 3. Brain Expression Across Anatomical Regions (GTEx v8 & HPA/BrainSpan)`,
    `- **Top Expressing Regions:**`,
    ...topRegions.map((reg) => {
      const m = gene.expressionByRegion[reg.name];
      return `  - ${reg.name} [${reg.source}]: **${m.rnaTpm} TPM** (log2 TPM+1 = ${m.log2TpmPlus1}), HPA Protein = ${m.hpaProteinLevel}, ${m.qtlType} |NES| = ${m.qtlAbsNes}`;
    }),
    `- **Thalamus [HPA / BrainSpan]:** ${thalamus ? `${thalamus.rnaTpm} normalized TPM-eq, HPA Protein = ${thalamus.hpaProteinLevel}` : 'N/A'}`,
    `- **HPA Cell-Type Specificity:** ${(gene.hpaCellSpecificity?.enrichedCellTypes ?? []).join(', ')} — ${gene.hpaCellSpecificity?.immunohistochemistryNote ?? ''}`,
    ``,
    `## 4. BrainSpan Developmental Trajectory & QTL Colocalization`,
    `- **Peak Vulnerability Epoch:** ${gene.brainSpanTrajectory.peakVulnerabilityEpoch}`,
    `- **Developmental Context:** ${gene.brainSpanTrajectory.clinicalTrajectoryNote}`,
    `- **Lead Brain eQTL:** ${gene.qtlColocalization.leadEqtlTissue} (${gene.qtlColocalization.leadEqtlSnp}, NES = ${gene.qtlColocalization.eqtlNes}, p = ${gene.qtlColocalization.eqtlPval})`,
    `- **Lead Brain sQTL:** ${gene.qtlColocalization.leadSqtlTissue} (${gene.qtlColocalization.leadSqtlDetails}, |NES| = ${gene.qtlColocalization.sqtlNes})`,
    ``,
    `## 5. Primary Literature References`,
    ...(data?.references ?? []).map((r) => `- PMID:${r.pmid} — ${r.citation}`),
    ``
  );

  return lines.join('\n');
}
