/**
 * Auto-generated NeuroVUS-Explorer Knowledge Base ES Module Mirror
 * Canonical Source: data/neuro_genes_variants.json
 * Monthly Sync: .github/workflows/monthly-sync.yml (cron: 0 5 1 * *)
 *
 * Do not hand-edit; run `python scripts/sync_neuro_variants.py --regenerate-only`
 * to regenerate deterministically from canonical JSON.
 */

export const NEURO_VUS_DATA = {
  "metadata": {
    "title": "NeuroVUS-Explorer Knowledge Base",
    "version": "1.0.0",
    "genomeBuild": "GRCh38",
    "lastSynced": "2026-12-09T20:33:22Z",
    "lastSyncedDisplay": "09 Dec 2026",
    "syncSchedule": "Monthly (1st of every month at 05:00 UTC via GitHub Actions)",
    "counts": {
      "gtexBrainRegions": 13,
      "totalAnatomicalRegions": 14,
      "developmentalStages": 9,
      "domains": 5,
      "genes": 14,
      "variants": 18,
      "pmids": 6
    },
    "sourceStatus": {
      "ClinVar": {
        "ok": true,
        "mode": "live-eutils",
        "fetchedVariants": 18,
        "updatedVariants": 18,
        "endpoint": "https://eutils.ncbi.nlm.nih.gov/entrez/eutils"
      },
      "GTEx": {
        "version": "v8",
        "pmid": "32913098",
        "brainRegions": 13
      },
      "BrainSpan": {
        "version": "Developmental Transcriptome",
        "pmid": "22031440",
        "stages": 9
      },
      "HPA": {
        "version": "Brain Atlas",
        "pmid": "32139519"
      },
      "gnomAD": {
        "version": "v4.1",
        "pmid": "38057664"
      }
    }
  },
  "brainRegions": [
    {
      "id": "frontal-cortex-ba9",
      "name": "Frontal Cortex BA9",
      "shortLabel": "Frontal BA9",
      "source": "GTEx v8",
      "isGtex": true,
      "gtexTissueId": "Brain_Frontal_Cortex_BA9",
      "group": "Neocortex",
      "anatomicalNotes": "Dorsolateral prefrontal cortex (Brodmann area 9); primary hub for cortical malformations (FCD II), frontotemporal lobar degeneration, and executive networks."
    },
    {
      "id": "anterior-cingulate-ba24",
      "name": "Anterior Cingulate BA24",
      "shortLabel": "ACC BA24",
      "source": "GTEx v8",
      "isGtex": true,
      "gtexTissueId": "Brain_Anterior_cingulate_cortex_BA24",
      "group": "Neocortex",
      "anatomicalNotes": "Paralimbic prefrontal cortex (Brodmann area 24); early von Economo neuron vulnerability in bvFTD (GRN / MAPT / TARDBP)."
    },
    {
      "id": "cortex",
      "name": "Cortex",
      "shortLabel": "Cortex",
      "source": "GTEx v8",
      "isGtex": true,
      "gtexTissueId": "Brain_Cortex",
      "group": "Neocortex",
      "anatomicalNotes": "General cerebral neocortex; major reservoir for somatic mTOR/PIK3CA/SLC35A2 mosaicism and cortical interneuron SCN1A expression."
    },
    {
      "id": "hippocampus",
      "name": "Hippocampus",
      "shortLabel": "Hippocampus",
      "source": "GTEx v8",
      "isGtex": true,
      "gtexTissueId": "Brain_Hippocampus",
      "group": "Limbic / Allocortex",
      "anatomicalNotes": "Medial temporal allocortex; high amyloid/tau/TDP-43 vulnerability (PSEN1, MAPT, GRN) and mesial temporal epileptogenesis."
    },
    {
      "id": "amygdala",
      "name": "Amygdala",
      "shortLabel": "Amygdala",
      "source": "GTEx v8",
      "isGtex": true,
      "gtexTissueId": "Brain_Amygdala",
      "group": "Limbic / Allocortex",
      "anatomicalNotes": "Limbic nuclear complex; prominent early proteinopathy accumulation in FTD/AD and limbic seizure propagation."
    },
    {
      "id": "caudate",
      "name": "Caudate",
      "shortLabel": "Caudate",
      "source": "GTEx v8",
      "isGtex": true,
      "gtexTissueId": "Brain_Caudate_basal_ganglia",
      "group": "Striatum / Basal Ganglia",
      "anatomicalNotes": "Dorsal striatum caudate nucleus; striatal-cortical loop node affected in leukodystrophies and tauopathies."
    },
    {
      "id": "putamen",
      "name": "Putamen",
      "shortLabel": "Putamen",
      "source": "GTEx v8",
      "isGtex": true,
      "gtexTissueId": "Brain_Putamen_basal_ganglia",
      "group": "Striatum / Basal Ganglia",
      "anatomicalNotes": "Dorsal striatum lentiform nucleus; motor loop relay with prominent oligodendroglial and GABAergic striatal signals."
    },
    {
      "id": "nucleus-accumbens",
      "name": "Nucleus Accumbens",
      "shortLabel": "NAcc",
      "source": "GTEx v8",
      "isGtex": true,
      "gtexTissueId": "Brain_Nucleus_accumbens_basal_ganglia",
      "group": "Striatum / Basal Ganglia",
      "anatomicalNotes": "Ventral striatum mesolimbic interface; vulnerable in frontotemporal behavioral syndromes."
    },
    {
      "id": "hypothalamus",
      "name": "Hypothalamus",
      "shortLabel": "Hypothalamus",
      "source": "GTEx v8",
      "isGtex": true,
      "gtexTissueId": "Brain_Hypothalamus",
      "group": "Diencephalon",
      "anatomicalNotes": "Ventral diencephalon autonomic-neuroendocrine hub; high astrocytic GFAP baseline near ependymal borders."
    },
    {
      "id": "thalamus",
      "name": "Thalamus",
      "shortLabel": "Thalamus [HPA/BS]",
      "source": "HPA / BrainSpan",
      "isGtex": false,
      "gtexTissueId": null,
      "group": "Diencephalon",
      "anatomicalNotes": "Thalamic relay complex annotated from Human Protein Atlas (HPA) Brain Atlas & BrainSpan RNA-seq (excluded from the GTEx v8 13-brain-region matrix)."
    },
    {
      "id": "substantia-nigra",
      "name": "Substantia Nigra",
      "shortLabel": "Sub. Nigra",
      "source": "GTEx v8",
      "isGtex": true,
      "gtexTissueId": "Brain_Substantia_nigra",
      "group": "Midbrain / Brainstem",
      "anatomicalNotes": "Ventral midbrain dopaminergic & nigral white-matter tract zone; prominent MAPT PSP vulnerability, microglial GRN, and myelinated fibers."
    },
    {
      "id": "cerebellar-hemisphere",
      "name": "Cerebellar Hemisphere",
      "shortLabel": "Cereb. Hem.",
      "source": "GTEx v8",
      "isGtex": true,
      "gtexTissueId": "Brain_Cerebellar_Hemisphere",
      "group": "Cerebellum",
      "anatomicalNotes": "Lateral cerebellar cortex & Purkinje/granule cell layers; high constitutive mRNA transcription and early brainstem/cerebellar leukodystrophy involvement."
    },
    {
      "id": "cerebellum",
      "name": "Cerebellum",
      "shortLabel": "Cerebellum",
      "source": "GTEx v8",
      "isGtex": true,
      "gtexTissueId": "Brain_Cerebellum",
      "group": "Cerebellum",
      "anatomicalNotes": "Cerebellar vermis & hemispheres; dense neuronal packing and strong sQTL/eQTL signal detection power in GTEx v8."
    },
    {
      "id": "spinal-cord-c1",
      "name": "Spinal Cord C1",
      "shortLabel": "Spinal C1",
      "source": "GTEx v8",
      "isGtex": true,
      "gtexTissueId": "Brain_Spinal_cord_cervical_c-1",
      "group": "White Matter / Spinal",
      "anatomicalNotes": "Cervical spinal cord C1; enriched in myelinating oligodendrocytes (PLP1, ARSA), astrocytes (GFAP), peroxisomes (ABCD1), and motor neurons (TARDBP)."
    }
  ],
  "developmentalStages": [
    {
      "id": "8-12-pcw",
      "label": "8–12 PCW",
      "epoch": "Early Fetal",
      "isPrenatal": true,
      "order": 0
    },
    {
      "id": "13-21-pcw",
      "label": "13–21 PCW",
      "epoch": "Mid-Fetal",
      "isPrenatal": true,
      "order": 1
    },
    {
      "id": "24-37-pcw",
      "label": "24–37 PCW",
      "epoch": "Late Fetal",
      "isPrenatal": true,
      "order": 2
    },
    {
      "id": "0-1-yr",
      "label": "0–1 yr",
      "epoch": "Infancy",
      "isPrenatal": false,
      "order": 3
    },
    {
      "id": "2-5-yr",
      "label": "2–5 yr",
      "epoch": "Early Childhood",
      "isPrenatal": false,
      "order": 4
    },
    {
      "id": "6-11-yr",
      "label": "6–11 yr",
      "epoch": "Middle Childhood",
      "isPrenatal": false,
      "order": 5
    },
    {
      "id": "12-19-yr",
      "label": "12–19 yr",
      "epoch": "Adolescence",
      "isPrenatal": false,
      "order": 6
    },
    {
      "id": "20-39-yr",
      "label": "20–39 yr",
      "epoch": "Young Adulthood",
      "isPrenatal": false,
      "order": 7
    },
    {
      "id": "40-plus-yr",
      "label": "40+ yr",
      "epoch": "Mature Adulthood",
      "isPrenatal": false,
      "order": 8
    }
  ],
  "domains": [
    {
      "id": "fcd-mtor",
      "name": "FCD II Mosaic mTOR",
      "shortLabel": "FCD II / mTOR",
      "description": "Malformations of cortical development (FCD IIa/IIb, MOGHE, hemimegalencephaly, TSC) driven by brain-restricted somatic mosaicism or germline-plus-somatic two-hit hyperactivation.",
      "accentColor": "cyan",
      "flagshipGene": "MTOR",
      "flagshipVariantId": "var-mtor-s2215f"
    },
    {
      "id": "leukodystrophies",
      "name": "Leukodystrophies",
      "shortLabel": "Leukodystrophies",
      "description": "Astrocytopathic, peroxisomal, lysosomal, and hypomyelinating white-matter disorders (Alexander, X-ALD, MLD, Pelizaeus-Merzbacher) featuring pseudodeficiency traps and postnatal myelination surges.",
      "accentColor": "emerald",
      "flagshipGene": "PLP1",
      "flagshipVariantId": "var-plp1-t181p"
    },
    {
      "id": "als-ftd",
      "name": "ALS / FTD",
      "shortLabel": "ALS / FTD",
      "description": "Frontotemporal lobar degeneration and amyotrophic lateral sclerosis spectrum (TARDBP LCD hotspots, MAPT exon 10 4R/3R sQTL splicing, GRN haploinsufficiency).",
      "accentColor": "amber",
      "flagshipGene": "MAPT",
      "flagshipVariantId": "var-mapt-ivs10"
    },
    {
      "id": "early-dementia",
      "name": "Early-Onset Dementia",
      "shortLabel": "Early Dementia",
      "description": "Autosomal-dominant neurodegenerative dementias (PSEN1 gamma-secretase, MAPT tauopathy, GRN progranulin deficiency) with regional cortical and limbic vulnerability.",
      "accentColor": "rose",
      "flagshipGene": "PSEN1",
      "flagshipVariantId": "var-psen1-e280a"
    },
    {
      "id": "epileptic-encephalopathies",
      "name": "Epileptic Encephalopathies",
      "shortLabel": "Epileptic Enceph.",
      "description": "Developmental and epileptic encephalopathies (Dravet NaV1.1 channelopathy with intron 20N poison-exon splicing, MOGHE SLC35A2 mosaicism, GATOR1/TSC focal epilepsies).",
      "accentColor": "cyan",
      "flagshipGene": "SCN1A",
      "flagshipVariantId": "var-scn1a-ivs20n"
    }
  ],
  "genes": [
    {
      "symbol": "MTOR",
      "name": "Mechanistic Target of Rapamycin Kinase",
      "domainId": "fcd-mtor",
      "secondaryDomains": [
        "epileptic-encephalopathies"
      ],
      "phenotype": "Focal Cortical Dysplasia Type II (FCD IIb / IIa), Hemimegalencephaly",
      "inheritance": "Somatic mosaic (post-zygotic activating gain-of-function)",
      "mechanism": "PI3K-AKT-mTORC1 kinase hyperactivation in radial glia / dysmorphic balloon neurons",
      "chrom": "chr1",
      "start": 11106535,
      "end": 11262556,
      "strand": "-",
      "transcript": "NM_004958.4",
      "ensemblId": "ENSG00000198793",
      "constraint": {
        "pli": 1.0,
        "loeuf": 0.14,
        "misZ": 6.12,
        "lofZ": 7.85,
        "interpretation": "Extreme LoF & missense constraint (pLI = 1.00, LOEUF = 0.14, misZ = 6.12); germline activating kinase variants are embryonic lethal, explaining brain-restricted somatic mosaic presentation."
      },
      "mosaicism": {
        "isMosaicRelevant": true,
        "typicalVafRange": "1–12% in resected FCD II cortex",
        "bloodVafExpectation": "0% (undetectable in peripheral blood/saliva)",
        "caveatBadge": "BRAIN-MOSAIC CRITICAL",
        "triageAlert": "Peripheral blood VAF = 0% does NOT exclude MTOR-driven FCD II. Post-zygotic neuroectodermal mutations (e.g., p.Ser2215Phe, p.Ser2215Tyr, p.Leu1460Pro) occur at 1–12% VAF exclusively in resected dysplastic brain tissue or CSF cell-free DNA and require >=500x–2000x duplex UMI sequencing."
      },
      "mosaicHotspots": [
        {
          "hgvsP": "p.Ser2215Phe",
          "alias": "S2215F",
          "hgvsC": "c.6644C>T",
          "domain": "Kinase domain (FCD II)"
        },
        {
          "hgvsP": "p.Ser2215Tyr",
          "alias": "S2215Y",
          "hgvsC": "c.6644C>A",
          "domain": "Kinase domain (FCD II)"
        },
        {
          "hgvsP": "p.Leu1460Pro",
          "alias": "L1460P",
          "hgvsC": "c.4379T>C",
          "domain": "FAT domain (FCD II)"
        }
      ],
      "expressionByRegion": {
        "Frontal Cortex BA9": {
          "rnaTpm": 22.4,
          "log2TpmPlus1": 4.55,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.14,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Anterior Cingulate BA24": {
          "rnaTpm": 21.8,
          "log2TpmPlus1": 4.51,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.12,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cortex": {
          "rnaTpm": 24.1,
          "log2TpmPlus1": 4.65,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.15,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Hippocampus": {
          "rnaTpm": 19.6,
          "log2TpmPlus1": 4.36,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.1,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Amygdala": {
          "rnaTpm": 17.8,
          "log2TpmPlus1": 4.23,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.08,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Caudate": {
          "rnaTpm": 20.5,
          "log2TpmPlus1": 4.43,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.11,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Putamen": {
          "rnaTpm": 20.1,
          "log2TpmPlus1": 4.4,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.11,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Nucleus Accumbens": {
          "rnaTpm": 19.2,
          "log2TpmPlus1": 4.34,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.09,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Hypothalamus": {
          "rnaTpm": 23.4,
          "log2TpmPlus1": 4.61,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.1,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Thalamus": {
          "rnaTpm": 21.0,
          "log2TpmPlus1": 4.46,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.09,
          "qtlType": "None",
          "dataSource": "HPA / BrainSpan"
        },
        "Substantia Nigra": {
          "rnaTpm": 18.7,
          "log2TpmPlus1": 4.3,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.08,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Cerebellar Hemisphere": {
          "rnaTpm": 36.8,
          "log2TpmPlus1": 5.24,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.18,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellum": {
          "rnaTpm": 34.9,
          "log2TpmPlus1": 5.17,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.16,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Spinal Cord C1": {
          "rnaTpm": 17.4,
          "log2TpmPlus1": 4.2,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.09,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        }
      },
      "brainSpanTrajectory": {
        "peakVulnerabilityEpoch": "Early-to-Late Fetal Neurogenesis (8–37 PCW)",
        "clinicalTrajectoryNote": "Sustained elevated prenatal expression across neocortex during radial glial proliferation and neuronal migration explains why somatic MTOR gain-of-function causes focal cortical dyslamination and cytomegalic dysmorphic neurons.",
        "series": {
          "neocortex": [
            5.4,
            5.6,
            5.2,
            4.7,
            4.5,
            4.4,
            4.4,
            4.3,
            4.3
          ],
          "cerebellum": [
            5.5,
            5.8,
            5.7,
            5.4,
            5.2,
            5.1,
            5.1,
            5.0,
            5.0
          ],
          "striatum": [
            5.1,
            5.2,
            4.9,
            4.5,
            4.4,
            4.3,
            4.3,
            4.2,
            4.2
          ],
          "whiteMatterSpinal": [
            4.9,
            5.0,
            4.6,
            4.2,
            4.1,
            4.0,
            4.0,
            3.9,
            3.9
          ]
        }
      },
      "qtlColocalization": {
        "leadEqtlTissue": "Brain Cerebellar Hemisphere (GTEx v8)",
        "leadEqtlSnp": "rs11121691 (cis-eQTL)",
        "eqtlNes": -0.18,
        "eqtlPval": "3.4e-5",
        "leadSqtlTissue": "None significant in brain",
        "leadSqtlDetails": "Pathogenic FCD II variants act via somatic catalytic kinase hyperactivation rather than cis-sQTL.",
        "sqtlNes": 0.05,
        "sqtlPval": "N/A",
        "interpretation": "Low cis-eQTL/sQTL effect size in bulk adult GTEx brain reflects tight developmental dosage buffering; somatic coding alleles bypass bulk regulatory constraint."
      },
      "hpaCellSpecificity": {
        "enrichedCellTypes": [
          "Excitatory pyramidal neurons",
          "Purkinje neurons",
          "Cortical interneurons"
        ],
        "reliability": "Enhanced (HPA Brain Atlas)",
        "immunohistochemistryNote": "Strong cytoplasmic/perinuclear immunoreactivity in cortical layer V pyramidal neurons and cerebellar Purkinje cells (PMID: 32139519).",
        "regionalProteinSummary": "High protein expression in Cerebral Cortex and Cerebellum; Medium across basal ganglia & diencephalon."
      }
    },
    {
      "symbol": "DEPDC5",
      "name": "DEP Domain Containing 5, GATOR1 Subcomplex Subunit",
      "domainId": "fcd-mtor",
      "secondaryDomains": [
        "epileptic-encephalopathies"
      ],
      "phenotype": "Familial Focal Epilepsy with Variable Foci (FFEVF1), FCD IIa (Two-Hit)",
      "inheritance": "Autosomal dominant germline + focal somatic second-hit (Knudson two-hit)",
      "mechanism": "Loss of GATOR1 amino-acid sensing negative regulation of mTORC1",
      "chrom": "chr22",
      "start": 31753955,
      "end": 31906998,
      "strand": "+",
      "transcript": "NM_001242896.3",
      "ensemblId": "ENSG00000100150",
      "constraint": {
        "pli": 1.0,
        "loeuf": 0.18,
        "misZ": 2.84,
        "lofZ": 5.92,
        "interpretation": "Severe LoF intolerance (pLI = 1.00, LOEUF = 0.18); truncating alleles drive autosomal dominant focal epilepsy with incomplete penetrance (~60–70%) unlocked by somatic second-hits."
      },
      "mosaicism": {
        "isMosaicRelevant": true,
        "typicalVafRange": "~50% germline + 2–15% somatic second-hit or focal LOH in cortex",
        "bloodVafExpectation": "Germline ~50% in blood; second-hit / pure somatic 0% in blood",
        "caveatBadge": "TWO-HIT GATOR1",
        "triageAlert": "Germline DEPDC5 LOF variants show ~60% penetrance; resected FCD IIa lesions frequently harbor a brain-only somatic second hit (point mutation or 22q UPD/LOH) undetectable in blood. Missense VUS (e.g., R485Q) require GATOR1 functional S6K phosphorylation evidence."
      },
      "mosaicHotspots": [
        {
          "hgvsP": "p.Arg239Ter",
          "alias": "R239*",
          "hgvsC": "c.715C>T",
          "domain": "N-terminal DUF3608 / SABA"
        },
        {
          "hgvsP": "p.Arg485Gln",
          "alias": "R485Q",
          "hgvsC": "c.1454G>A",
          "domain": "SHEN / Structural core"
        }
      ],
      "expressionByRegion": {
        "Frontal Cortex BA9": {
          "rnaTpm": 18.2,
          "log2TpmPlus1": 4.26,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.24,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Anterior Cingulate BA24": {
          "rnaTpm": 17.5,
          "log2TpmPlus1": 4.21,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.21,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cortex": {
          "rnaTpm": 19.8,
          "log2TpmPlus1": 4.38,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.28,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Hippocampus": {
          "rnaTpm": 16.4,
          "log2TpmPlus1": 4.12,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.19,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Amygdala": {
          "rnaTpm": 15.1,
          "log2TpmPlus1": 4.01,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.16,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Caudate": {
          "rnaTpm": 14.8,
          "log2TpmPlus1": 3.98,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.18,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Putamen": {
          "rnaTpm": 14.3,
          "log2TpmPlus1": 3.94,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.17,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Nucleus Accumbens": {
          "rnaTpm": 13.9,
          "log2TpmPlus1": 3.9,
          "hpaProteinLevel": "Low",
          "hpaScore": 1,
          "qtlAbsNes": 0.15,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Hypothalamus": {
          "rnaTpm": 14.6,
          "log2TpmPlus1": 3.96,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.16,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Thalamus": {
          "rnaTpm": 15.8,
          "log2TpmPlus1": 4.07,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.12,
          "qtlType": "None",
          "dataSource": "HPA / BrainSpan"
        },
        "Substantia Nigra": {
          "rnaTpm": 13.2,
          "log2TpmPlus1": 3.83,
          "hpaProteinLevel": "Low",
          "hpaScore": 1,
          "qtlAbsNes": 0.14,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Cerebellar Hemisphere": {
          "rnaTpm": 29.4,
          "log2TpmPlus1": 4.93,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.34,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellum": {
          "rnaTpm": 27.9,
          "log2TpmPlus1": 4.85,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.31,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Spinal Cord C1": {
          "rnaTpm": 11.8,
          "log2TpmPlus1": 3.68,
          "hpaProteinLevel": "Low",
          "hpaScore": 1,
          "qtlAbsNes": 0.13,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        }
      },
      "brainSpanTrajectory": {
        "peakVulnerabilityEpoch": "Mid-Fetal -> Infancy Cortical Maturation (13 PCW – 1 yr)",
        "clinicalTrajectoryNote": "Cortical DEPDC5 expression rises during mid-fetal synaptogenesis and remains stable postnatally, matching focal epilepsy onset across childhood/adolescence.",
        "series": {
          "neocortex": [
            4.2,
            4.6,
            4.7,
            4.5,
            4.4,
            4.3,
            4.2,
            4.2,
            4.1
          ],
          "cerebellum": [
            4.5,
            4.9,
            5.1,
            4.9,
            4.8,
            4.8,
            4.7,
            4.7,
            4.6
          ],
          "striatum": [
            4.0,
            4.3,
            4.3,
            4.1,
            4.0,
            3.9,
            3.9,
            3.8,
            3.8
          ],
          "whiteMatterSpinal": [
            3.5,
            3.7,
            3.8,
            3.6,
            3.5,
            3.4,
            3.4,
            3.3,
            3.3
          ]
        }
      },
      "qtlColocalization": {
        "leadEqtlTissue": "Brain Cortex (GTEx v8)",
        "leadEqtlSnp": "rs5753650 (cis-eQTL)",
        "eqtlNes": 0.28,
        "eqtlPval": "1.1e-6",
        "leadSqtlTissue": "Brain Cerebellar Hemisphere (GTEx v8)",
        "leadSqtlDetails": "Alternative 5' / internal exon usage sQTL",
        "sqtlNes": 0.34,
        "sqtlPval": "4.8e-7",
        "interpretation": "Moderate cerebellar sQTL and cortical eQTL support transcript-isoform sensitivity, though clinical FCD IIa requires GATOR1 loss of function."
      },
      "hpaCellSpecificity": {
        "enrichedCellTypes": [
          "Cortical excitatory neurons",
          "Cerebellar granule cells",
          "GABAergic interneurons"
        ],
        "reliability": "Supported (HPA Brain Atlas)",
        "immunohistochemistryNote": "Predominantly neuronal cytoplasmic staining across neocortical layers II–VI and cerebellar Purkinje/granule layers.",
        "regionalProteinSummary": "High in Cortex and Cerebellum; Medium across Hippocampus, Caudate, Putamen, and Thalamus."
      }
    },
    {
      "symbol": "SLC35A2",
      "name": "Solute Carrier Family 35 Member A2",
      "domainId": "fcd-mtor",
      "secondaryDomains": [
        "epileptic-encephalopathies"
      ],
      "phenotype": "MOGHE (Mild Malformation of Cortical Development with Oligodendroglial Hyperplasia), SLC35A2-CDG",
      "inheritance": "X-linked brain somatic mosaic (MOGHE) or germline de novo (DEE)",
      "mechanism": "Golgi UDP-galactose transporter loss causing N-/O-glycosylation defects in neurons and oligodendroglia",
      "chrom": "chrX",
      "start": 48903183,
      "end": 48911646,
      "strand": "-",
      "transcript": "NM_005660.3",
      "ensemblId": "ENSG00000102100",
      "constraint": {
        "pli": 0.99,
        "loeuf": 0.16,
        "misZ": 3.12,
        "lofZ": 4.45,
        "interpretation": "Strong X-linked constraint (pLI = 0.99, LOEUF = 0.16); male germline hemizygous null alleles are severely deleterious, whereas post-zygotic brain mosaicism causes MOGHE."
      },
      "mosaicism": {
        "isMosaicRelevant": true,
        "typicalVafRange": "2–25% in resected MOGHE frontal/temporal cortex & subcortical white matter",
        "bloodVafExpectation": "0% in peripheral blood leukocytes",
        "caveatBadge": "MOGHE X-MOSAIC",
        "triageAlert": "Brain-mosaic SLC35A2 variants drive MOGHE (non-lesional or subtle MRI frontal epilepsy with oligodendroglial hyperplasia at the gray-white junction). Peripheral blood DNA yields 0% VAF; diagnosis requires resected surgical specimen sequencing + serum transferrin/glycomic caveats."
      },
      "mosaicHotspots": [
        {
          "hgvsP": "p.Ser304Pro",
          "alias": "S304P",
          "hgvsC": "c.910T>C",
          "domain": "Transmembrane domain 9 (MOGHE)"
        }
      ],
      "expressionByRegion": {
        "Frontal Cortex BA9": {
          "rnaTpm": 16.8,
          "log2TpmPlus1": 4.15,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.22,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Anterior Cingulate BA24": {
          "rnaTpm": 15.9,
          "log2TpmPlus1": 4.08,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.18,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Cortex": {
          "rnaTpm": 17.6,
          "log2TpmPlus1": 4.22,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.25,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Hippocampus": {
          "rnaTpm": 14.5,
          "log2TpmPlus1": 3.95,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.17,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Amygdala": {
          "rnaTpm": 13.7,
          "log2TpmPlus1": 3.88,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.14,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Caudate": {
          "rnaTpm": 14.1,
          "log2TpmPlus1": 3.92,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.15,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Putamen": {
          "rnaTpm": 13.8,
          "log2TpmPlus1": 3.89,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.16,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Nucleus Accumbens": {
          "rnaTpm": 13.2,
          "log2TpmPlus1": 3.83,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.13,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Hypothalamus": {
          "rnaTpm": 14.9,
          "log2TpmPlus1": 3.99,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.15,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Thalamus": {
          "rnaTpm": 15.4,
          "log2TpmPlus1": 4.04,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.11,
          "qtlType": "None",
          "dataSource": "HPA / BrainSpan"
        },
        "Substantia Nigra": {
          "rnaTpm": 12.6,
          "log2TpmPlus1": 3.77,
          "hpaProteinLevel": "Low",
          "hpaScore": 1,
          "qtlAbsNes": 0.12,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Cerebellar Hemisphere": {
          "rnaTpm": 22.8,
          "log2TpmPlus1": 4.57,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.27,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellum": {
          "rnaTpm": 21.5,
          "log2TpmPlus1": 4.49,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.24,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Spinal Cord C1": {
          "rnaTpm": 14.2,
          "log2TpmPlus1": 3.93,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.16,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        }
      },
      "brainSpanTrajectory": {
        "peakVulnerabilityEpoch": "Mid-Fetal -> Early Infancy Gliogenesis (13 PCW – 1 yr)",
        "clinicalTrajectoryNote": "Peaks during fetal cortical migration and early oligodendrocyte progenitor proliferation at the gray-white interface, matching MOGHE histopathology.",
        "series": {
          "neocortex": [
            4.3,
            4.7,
            4.6,
            4.2,
            4.0,
            3.9,
            3.9,
            3.8,
            3.8
          ],
          "cerebellum": [
            4.4,
            4.8,
            4.9,
            4.6,
            4.5,
            4.4,
            4.4,
            4.3,
            4.3
          ],
          "striatum": [
            4.0,
            4.3,
            4.2,
            3.9,
            3.8,
            3.7,
            3.7,
            3.6,
            3.6
          ],
          "whiteMatterSpinal": [
            4.1,
            4.5,
            4.6,
            4.4,
            4.2,
            4.0,
            3.9,
            3.9,
            3.8
          ]
        }
      },
      "qtlColocalization": {
        "leadEqtlTissue": "Brain Cortex (GTEx v8)",
        "leadEqtlSnp": "rs2236004 (cis-eQTL)",
        "eqtlNes": 0.25,
        "eqtlPval": "6.2e-5",
        "leadSqtlTissue": "None significant",
        "leadSqtlDetails": "X-chromosome dosage and post-zygotic mosaicism dominate over common cis-sQTLs.",
        "sqtlNes": 0.08,
        "sqtlPval": "N/A",
        "interpretation": "In males with brain-mosaic X-linked SLC35A2 variants, every mutant cell is functionally null due to hemizygosity; in females, X-inactivation plus mosaic fraction governs severity."
      },
      "hpaCellSpecificity": {
        "enrichedCellTypes": [
          "Oligodendrocytes",
          "Oligodendrocyte precursor cells",
          "Pyramidal neurons"
        ],
        "reliability": "Supported (HPA Brain Atlas)",
        "immunohistochemistryNote": "Golgi-apparatus granular staining in cortical neurons and subcortical white-matter oligodendroglia.",
        "regionalProteinSummary": "High in Frontal Cortex BA9, Cortex, and Cerebellum; Medium across deep gray structures."
      }
    },
    {
      "symbol": "TSC2",
      "name": "TSC Complex Subunit 2 (Tuberin)",
      "domainId": "fcd-mtor",
      "secondaryDomains": [
        "epileptic-encephalopathies"
      ],
      "phenotype": "Tuberous Sclerosis Complex (Subcortical Tubers, SEGA, Infantile Spasms)",
      "inheritance": "Autosomal dominant germline or somatic mosaicism (10–15% blood-negative NMI)",
      "mechanism": "Loss of TSC1-TSC2-TBC1D7 GAP inhibition of RHEB causing constitutive mTORC1 activation",
      "chrom": "chr16",
      "start": 2047985,
      "end": 2089491,
      "strand": "+",
      "transcript": "NM_000548.5",
      "ensemblId": "ENSG00000103197",
      "constraint": {
        "pli": 1.0,
        "loeuf": 0.15,
        "misZ": 4.35,
        "lofZ": 6.8,
        "interpretation": "Intolerant to both LoF and missense perturbation (pLI = 1.00, LOEUF = 0.15); GAP-domain and TSC1-binding missense alleles abolish RHEB repression."
      },
      "mosaicism": {
        "isMosaicRelevant": true,
        "typicalVafRange": "50% germline OR 1–15% low-level somatic mosaicism in NMI TSC",
        "bloodVafExpectation": "Negative ('No Mutation Identified') on routine 30x–100x blood WES in ~10–15%",
        "caveatBadge": "NMI MOSAIC TSC2",
        "triageAlert": "Up to 15% of clinical Tuberous Sclerosis patients test negative on standard germline blood panels due to low-level mosaic TSC2 variants (<5% VAF) or deep intronic splice variants; evaluate skin angiofibroma / cortical tuber tissue or high-depth UMI sequencing."
      },
      "mosaicHotspots": [
        {
          "hgvsP": "p.Arg611Gln",
          "alias": "R611Q",
          "hgvsC": "c.1832G>A",
          "domain": "TSC1-interaction / chaperone domain"
        }
      ],
      "expressionByRegion": {
        "Frontal Cortex BA9": {
          "rnaTpm": 27.6,
          "log2TpmPlus1": 4.84,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.19,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Anterior Cingulate BA24": {
          "rnaTpm": 26.2,
          "log2TpmPlus1": 4.77,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.17,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cortex": {
          "rnaTpm": 29.1,
          "log2TpmPlus1": 4.91,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.22,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Hippocampus": {
          "rnaTpm": 24.4,
          "log2TpmPlus1": 4.67,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.16,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Amygdala": {
          "rnaTpm": 21.8,
          "log2TpmPlus1": 4.51,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.14,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Caudate": {
          "rnaTpm": 25.0,
          "log2TpmPlus1": 4.7,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.18,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Putamen": {
          "rnaTpm": 24.1,
          "log2TpmPlus1": 4.65,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.16,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Nucleus Accumbens": {
          "rnaTpm": 22.9,
          "log2TpmPlus1": 4.58,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.14,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Hypothalamus": {
          "rnaTpm": 25.8,
          "log2TpmPlus1": 4.74,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.15,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Thalamus": {
          "rnaTpm": 24.5,
          "log2TpmPlus1": 4.67,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.12,
          "qtlType": "None",
          "dataSource": "HPA / BrainSpan"
        },
        "Substantia Nigra": {
          "rnaTpm": 21.3,
          "log2TpmPlus1": 4.48,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.13,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Cerebellar Hemisphere": {
          "rnaTpm": 44.2,
          "log2TpmPlus1": 5.5,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.29,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellum": {
          "rnaTpm": 41.8,
          "log2TpmPlus1": 5.42,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.27,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Spinal Cord C1": {
          "rnaTpm": 20.5,
          "log2TpmPlus1": 4.43,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.14,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        }
      },
      "brainSpanTrajectory": {
        "peakVulnerabilityEpoch": "Mid-Fetal -> Late Fetal Tuberogenesis (13–37 PCW)",
        "clinicalTrajectoryNote": "Strong prenatal expression peaks across neocortex and subventricular zone, matching fetal emergence of cortical tubers and subependymal nodules visible on fetal MRI.",
        "series": {
          "neocortex": [
            5.2,
            5.5,
            5.4,
            4.9,
            4.8,
            4.7,
            4.7,
            4.6,
            4.6
          ],
          "cerebellum": [
            5.4,
            5.8,
            5.9,
            5.6,
            5.5,
            5.4,
            5.4,
            5.3,
            5.3
          ],
          "striatum": [
            4.9,
            5.2,
            5.0,
            4.7,
            4.6,
            4.5,
            4.5,
            4.4,
            4.4
          ],
          "whiteMatterSpinal": [
            4.6,
            4.8,
            4.7,
            4.4,
            4.3,
            4.2,
            4.2,
            4.1,
            4.1
          ]
        }
      },
      "qtlColocalization": {
        "leadEqtlTissue": "Brain Cortex (GTEx v8)",
        "leadEqtlSnp": "rs2073636 (cis-eQTL)",
        "eqtlNes": 0.22,
        "eqtlPval": "2.4e-5",
        "leadSqtlTissue": "Brain Cerebellar Hemisphere (GTEx v8)",
        "leadSqtlDetails": "Alternative exon 25/31 splicing sQTL",
        "sqtlNes": 0.29,
        "sqtlPval": "8.7e-6",
        "interpretation": "Cerebellar sQTLs track alternative splicing of regulatory phosphorylation motifs; clinical TSC requires disruption of GAP or complex stability."
      },
      "hpaCellSpecificity": {
        "enrichedCellTypes": [
          "Cortical pyramidal neurons",
          "Subventricular radial glia",
          "Purkinje cells"
        ],
        "reliability": "Enhanced (HPA Brain Atlas)",
        "immunohistochemistryNote": "Dense cytoplasmic positivity in cortical neurons and ependymal/subependymal cells.",
        "regionalProteinSummary": "High in Neocortex and Cerebellum; Medium across deep gray nuclei and spinal cord."
      }
    },
    {
      "symbol": "PIK3CA",
      "name": "Phosphatidylinositol-4,5-Bisphosphate 3-Kinase Catalytic Subunit Alpha",
      "domainId": "fcd-mtor",
      "secondaryDomains": [
        "epileptic-encephalopathies"
      ],
      "phenotype": "Hemimegalencephaly (HME), Dysplastic Megalencephaly, FCD IIa",
      "inheritance": "Somatic mosaic (post-zygotic activating hotspot gain-of-function)",
      "mechanism": "Constitutive PI3K p110-alpha lipid kinase activation driving AKT-mTORC1 cortical overgrowth",
      "chrom": "chr3",
      "start": 179148357,
      "end": 179240093,
      "strand": "+",
      "transcript": "NM_006218.4",
      "ensemblId": "ENSG00000121879",
      "constraint": {
        "pli": 1.0,
        "loeuf": 0.19,
        "misZ": 4.18,
        "lofZ": 5.3,
        "interpretation": "Highly constrained against both LoF (pLI = 1.00, LOEUF = 0.19) and missense variation (misZ = 4.18); canonical helical/kinase activating hotspots are germline lethal."
      },
      "mosaicism": {
        "isMosaicRelevant": true,
        "typicalVafRange": "3–30% in HME / FCD IIa resected cortex",
        "bloodVafExpectation": "0% in peripheral blood (unless syndromic MCAP)",
        "caveatBadge": "HME BRAIN MOSAIC",
        "triageAlert": "Post-zygotic PIK3CA p.His1047Arg and p.Glu545Lys cause catastrophic hemispheric cortical overgrowth (hemimegalencephaly) at 3–30% VAF in brain tissue while remaining completely absent (0% VAF) in peripheral blood."
      },
      "mosaicHotspots": [
        {
          "hgvsP": "p.His1047Arg",
          "alias": "H1047R",
          "hgvsC": "c.3140A>G",
          "domain": "Kinase activation loop (HME / FCD II)"
        }
      ],
      "expressionByRegion": {
        "Frontal Cortex BA9": {
          "rnaTpm": 11.4,
          "log2TpmPlus1": 3.63,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.16,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Anterior Cingulate BA24": {
          "rnaTpm": 10.9,
          "log2TpmPlus1": 3.57,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.13,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Cortex": {
          "rnaTpm": 12.1,
          "log2TpmPlus1": 3.71,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.18,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Hippocampus": {
          "rnaTpm": 10.2,
          "log2TpmPlus1": 3.49,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.12,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Amygdala": {
          "rnaTpm": 9.6,
          "log2TpmPlus1": 3.41,
          "hpaProteinLevel": "Low",
          "hpaScore": 1,
          "qtlAbsNes": 0.1,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Caudate": {
          "rnaTpm": 10.8,
          "log2TpmPlus1": 3.56,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.14,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Putamen": {
          "rnaTpm": 10.5,
          "log2TpmPlus1": 3.52,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.13,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Nucleus Accumbens": {
          "rnaTpm": 9.9,
          "log2TpmPlus1": 3.45,
          "hpaProteinLevel": "Low",
          "hpaScore": 1,
          "qtlAbsNes": 0.11,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Hypothalamus": {
          "rnaTpm": 11.2,
          "log2TpmPlus1": 3.61,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.12,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Thalamus": {
          "rnaTpm": 10.6,
          "log2TpmPlus1": 3.54,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.09,
          "qtlType": "None",
          "dataSource": "HPA / BrainSpan"
        },
        "Substantia Nigra": {
          "rnaTpm": 9.4,
          "log2TpmPlus1": 3.38,
          "hpaProteinLevel": "Low",
          "hpaScore": 1,
          "qtlAbsNes": 0.1,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Cerebellar Hemisphere": {
          "rnaTpm": 16.4,
          "log2TpmPlus1": 4.12,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.21,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellum": {
          "rnaTpm": 15.8,
          "log2TpmPlus1": 4.07,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.19,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Spinal Cord C1": {
          "rnaTpm": 10.1,
          "log2TpmPlus1": 3.47,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.11,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        }
      },
      "brainSpanTrajectory": {
        "peakVulnerabilityEpoch": "Early-to-Mid Fetal Cortical Proliferation (8–21 PCW)",
        "clinicalTrajectoryNote": "Highest cortical expression occurs during early-to-mid fetal neurogenesis (8–21 PCW), explaining why early embryonic mosaic events produce whole-hemisphere megalencephaly whereas later events yield focal dysplasia.",
        "series": {
          "neocortex": [
            4.3,
            4.4,
            3.9,
            3.6,
            3.5,
            3.4,
            3.4,
            3.3,
            3.3
          ],
          "cerebellum": [
            4.5,
            4.7,
            4.4,
            4.1,
            4.0,
            4.0,
            3.9,
            3.9,
            3.8
          ],
          "striatum": [
            3.9,
            4.0,
            3.7,
            3.4,
            3.3,
            3.3,
            3.2,
            3.2,
            3.1
          ],
          "whiteMatterSpinal": [
            3.7,
            3.8,
            3.6,
            3.3,
            3.2,
            3.2,
            3.1,
            3.1,
            3.0
          ]
        }
      },
      "qtlColocalization": {
        "leadEqtlTissue": "Brain Cerebellar Hemisphere (GTEx v8)",
        "leadEqtlSnp": "rs2699887 (cis-eQTL)",
        "eqtlNes": 0.21,
        "eqtlPval": "1.9e-4",
        "leadSqtlTissue": "None significant",
        "leadSqtlDetails": "Driver mechanism is somatic catalytic lipid-kinase gain-of-function, not splicing QTL.",
        "sqtlNes": 0.06,
        "sqtlPval": "N/A",
        "interpretation": "Low-to-moderate adult mRNA TPM does not reflect strong catalytic signaling leverage during fetal progenitor expansion."
      },
      "hpaCellSpecificity": {
        "enrichedCellTypes": [
          "Neural stem/progenitor cells",
          "Cortical neurons",
          "Vascular endothelial cells"
        ],
        "reliability": "Supported (HPA Brain Atlas)",
        "immunohistochemistryNote": "Moderate cytoplasmic staining across cortical gray matter and cerebellar granular/Purkinje layers.",
        "regionalProteinSummary": "High in Cerebellum; Medium across cerebral cortex, thalamus, and striatum."
      }
    },
    {
      "symbol": "GFAP",
      "name": "Glial Fibrillary Acidic Protein",
      "domainId": "leukodystrophies",
      "secondaryDomains": [],
      "phenotype": "Alexander Disease (AxD — Rosenthal Fiber Astrocytopathy)",
      "inheritance": "Autosomal dominant (typically de novo heterozygous gain-of-function)",
      "mechanism": "Toxic GFAP intermediate filament aggregation forming astrocytic Rosenthal fibers",
      "chrom": "chr17",
      "start": 44905626,
      "end": 44915552,
      "strand": "-",
      "transcript": "NM_002055.5",
      "ensemblId": "ENSG00000131095",
      "constraint": {
        "pli": 0.72,
        "loeuf": 0.42,
        "misZ": 3.45,
        "lofZ": 1.9,
        "interpretation": "Elevated missense constraint (misZ = 3.45) relative to moderate LoF constraint; Alexander disease arises from toxic dominant gain-of-function missense alleles (e.g., R239C/H, R79C/H), NOT haploinsufficiency."
      },
      "mosaicism": {
        "isMosaicRelevant": false,
        "typicalVafRange": "~50% heterozygous germline (rare parental gonadal mosaicism reported)",
        "bloodVafExpectation": "Detectable in blood DNA (~50% VAF)",
        "caveatBadge": "ASTROCYTOPATHY GOF",
        "triageAlert": "GFAP is almost exclusively astrocytic (absent in neurons) and causes Alexander disease via toxic dominant-negative / gain-of-function Rosenthal fiber aggregation; null/LoF variants do NOT cause classic AxD. Strong frontal white-matter, periventricular, and cervical spinal cord MRI signal mirrors regional GFAP expression."
      },
      "mosaicHotspots": [
        {
          "hgvsP": "p.Arg239Cys",
          "alias": "R239C",
          "hgvsC": "c.715C>T",
          "domain": "Coil 2A/2B rod domain hotspot"
        }
      ],
      "expressionByRegion": {
        "Frontal Cortex BA9": {
          "rnaTpm": 682.4,
          "log2TpmPlus1": 9.42,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.39,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Anterior Cingulate BA24": {
          "rnaTpm": 795.2,
          "log2TpmPlus1": 9.64,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.42,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cortex": {
          "rnaTpm": 741.8,
          "log2TpmPlus1": 9.54,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.44,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Hippocampus": {
          "rnaTpm": 1284.5,
          "log2TpmPlus1": 10.33,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.48,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Amygdala": {
          "rnaTpm": 1140.6,
          "log2TpmPlus1": 10.16,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.36,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Caudate": {
          "rnaTpm": 1192.3,
          "log2TpmPlus1": 10.22,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.41,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Putamen": {
          "rnaTpm": 986.4,
          "log2TpmPlus1": 9.95,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.38,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Nucleus Accumbens": {
          "rnaTpm": 1085.2,
          "log2TpmPlus1": 10.09,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.35,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Hypothalamus": {
          "rnaTpm": 1690.5,
          "log2TpmPlus1": 10.72,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.45,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Thalamus": {
          "rnaTpm": 912.0,
          "log2TpmPlus1": 9.83,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.24,
          "qtlType": "None",
          "dataSource": "HPA / BrainSpan"
        },
        "Substantia Nigra": {
          "rnaTpm": 1524.8,
          "log2TpmPlus1": 10.58,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.4,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellar Hemisphere": {
          "rnaTpm": 614.2,
          "log2TpmPlus1": 9.26,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.33,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellum": {
          "rnaTpm": 648.7,
          "log2TpmPlus1": 9.34,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.35,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Spinal Cord C1": {
          "rnaTpm": 2418.6,
          "log2TpmPlus1": 11.24,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.56,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        }
      },
      "brainSpanTrajectory": {
        "peakVulnerabilityEpoch": "Late Fetal -> Early Childhood Astrocyte Maturation (24 PCW – 5 yr)",
        "clinicalTrajectoryNote": "Astrocytic GFAP surges from late gestation into early childhood (24–37 PCW through 2–5 yr) and stays massively elevated across adult white matter/spinal cord, mirroring infantile and juvenile Alexander disease onset.",
        "series": {
          "neocortex": [
            1.8,
            3.2,
            5.8,
            7.6,
            8.9,
            9.2,
            9.3,
            9.4,
            9.5
          ],
          "cerebellum": [
            1.9,
            3.5,
            6.1,
            7.8,
            8.8,
            9.0,
            9.1,
            9.1,
            9.2
          ],
          "striatum": [
            2.1,
            3.8,
            6.4,
            8.1,
            9.2,
            9.4,
            9.5,
            9.6,
            9.6
          ],
          "whiteMatterSpinal": [
            2.6,
            4.9,
            7.5,
            9.4,
            10.6,
            10.9,
            11.0,
            11.1,
            11.2
          ]
        }
      },
      "qtlColocalization": {
        "leadEqtlTissue": "Brain Spinal Cord Cervical C-1 (GTEx v8)",
        "leadEqtlSnp": "rs2070935 (cis-eQTL)",
        "eqtlNes": 0.56,
        "eqtlPval": "4.2e-11",
        "leadSqtlTissue": "Brain Cerebellum (GTEx v8)",
        "leadSqtlDetails": "GFAP-alpha vs GFAP-delta 3' isoform sQTL",
        "sqtlNes": 0.35,
        "sqtlPval": "1.6e-7",
        "interpretation": "Markedly elevated cervical spinal cord and hypothalamic astrocytic expression plus spinal eQTL explain bulbar/cervical medullary lesion tropism in juvenile/adult Alexander disease."
      },
      "hpaCellSpecificity": {
        "enrichedCellTypes": [
          "Fibrous astrocytes",
          "Protoplasmic astrocytes",
          "Bergmann glia"
        ],
        "reliability": "Enhanced (HPA Brain Atlas)",
        "immunohistochemistryNote": "Intense astrocyte cytoskeletal staining across subpial glia limitans, white-matter tracts, and spinal cord (PMID: 32139519).",
        "regionalProteinSummary": "Uniformly High across all 14 CNS structures, peaking in white-matter-rich Spinal Cord C1, Hypothalamus, and Hippocampus."
      }
    },
    {
      "symbol": "ABCD1",
      "name": "ATP Binding Cassette Subfamily D Member 1",
      "domainId": "leukodystrophies",
      "secondaryDomains": [],
      "phenotype": "X-Linked Adrenoleukodystrophy (X-ALD) / Adrenomyeloneuropathy (AMN)",
      "inheritance": "X-linked recessive (manifesting heterozygotes in ~60–80% of older females)",
      "mechanism": "Loss of peroxisomal VLCFA CoA-ester transporter (ALDP) causing C26:0 accumulation & demyelination",
      "chrom": "chrX",
      "start": 153724495,
      "end": 153744755,
      "strand": "+",
      "transcript": "NM_000033.4",
      "ensemblId": "ENSG00000101986",
      "constraint": {
        "pli": 0.94,
        "loeuf": 0.24,
        "misZ": 3.1,
        "lofZ": 3.92,
        "interpretation": "Constrained X-linked gene (LOEUF = 0.24, pLI = 0.94); hemizygous loss triggers childhood cerebral ALD or adult AMN."
      },
      "mosaicism": {
        "isMosaicRelevant": false,
        "typicalVafRange": "Hemizygous (100% in males) or heterozygous (~50% in females)",
        "bloodVafExpectation": "Detectable in blood DNA + plasma VLCFA (C26:0/C22:0) biomarker",
        "caveatBadge": "VLCFA BIOMARKER",
        "triageAlert": "Always correlate ABCD1 VUS with plasma Very Long-Chain Fatty Acids (C26:0, C24:0/C22:0, C26:0-LPC). Note high pseudogene homology of exons 7–10 on chr2/10/16/22 requiring long-range PCR or verified unique alignment!"
      },
      "mosaicHotspots": [
        {
          "hgvsP": "p.Arg617His",
          "alias": "R617H",
          "hgvsC": "c.1850G>A",
          "domain": "ABC nucleotide-binding domain"
        }
      ],
      "expressionByRegion": {
        "Frontal Cortex BA9": {
          "rnaTpm": 11.8,
          "log2TpmPlus1": 3.68,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.24,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Anterior Cingulate BA24": {
          "rnaTpm": 12.1,
          "log2TpmPlus1": 3.71,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.22,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cortex": {
          "rnaTpm": 12.5,
          "log2TpmPlus1": 3.75,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.26,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Hippocampus": {
          "rnaTpm": 13.4,
          "log2TpmPlus1": 3.85,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.23,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Amygdala": {
          "rnaTpm": 11.9,
          "log2TpmPlus1": 3.69,
          "hpaProteinLevel": "Low",
          "hpaScore": 1,
          "qtlAbsNes": 0.18,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Caudate": {
          "rnaTpm": 13.0,
          "log2TpmPlus1": 3.81,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.2,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Putamen": {
          "rnaTpm": 12.6,
          "log2TpmPlus1": 3.77,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.19,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Nucleus Accumbens": {
          "rnaTpm": 11.7,
          "log2TpmPlus1": 3.67,
          "hpaProteinLevel": "Low",
          "hpaScore": 1,
          "qtlAbsNes": 0.17,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Hypothalamus": {
          "rnaTpm": 15.2,
          "log2TpmPlus1": 4.02,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.25,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Thalamus": {
          "rnaTpm": 14.0,
          "log2TpmPlus1": 3.91,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.14,
          "qtlType": "None",
          "dataSource": "HPA / BrainSpan"
        },
        "Substantia Nigra": {
          "rnaTpm": 15.6,
          "log2TpmPlus1": 4.05,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.26,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellar Hemisphere": {
          "rnaTpm": 14.8,
          "log2TpmPlus1": 3.98,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.28,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellum": {
          "rnaTpm": 14.1,
          "log2TpmPlus1": 3.92,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.25,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Spinal Cord C1": {
          "rnaTpm": 22.9,
          "log2TpmPlus1": 4.58,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.38,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        }
      },
      "brainSpanTrajectory": {
        "peakVulnerabilityEpoch": "Early Childhood -> Young Adulthood Myelination Maintenance (2–39 yr)",
        "clinicalTrajectoryNote": "Steady prenatal baseline followed by postnatal upregulation in white-matter / spinal tracts matching childhood cerebral ALD (4–10 yr) and adult-onset AMN spinal tractopathy.",
        "series": {
          "neocortex": [
            3.2,
            3.3,
            3.4,
            3.5,
            3.7,
            3.7,
            3.7,
            3.7,
            3.6
          ],
          "cerebellum": [
            3.4,
            3.5,
            3.6,
            3.8,
            4.0,
            4.0,
            4.0,
            3.9,
            3.9
          ],
          "striatum": [
            3.1,
            3.2,
            3.3,
            3.4,
            3.6,
            3.6,
            3.6,
            3.5,
            3.5
          ],
          "whiteMatterSpinal": [
            3.3,
            3.5,
            3.8,
            4.2,
            4.5,
            4.6,
            4.6,
            4.6,
            4.5
          ]
        }
      },
      "qtlColocalization": {
        "leadEqtlTissue": "Brain Spinal Cord Cervical C-1 (GTEx v8)",
        "leadEqtlSnp": "rs2071449 (cis-eQTL)",
        "eqtlNes": 0.38,
        "eqtlPval": "5.9e-7",
        "leadSqtlTissue": "None significant",
        "leadSqtlDetails": "Exon 7–10 paralogous pseudogene sequences require cautious short-read alignment filtering.",
        "sqtlNes": 0.09,
        "sqtlPval": "N/A",
        "interpretation": "Spinal Cord C1 enrichment matches the universal myeloneuropathy phenotype affecting corticospinal and dorsal column tracts."
      },
      "hpaCellSpecificity": {
        "enrichedCellTypes": [
          "Microglia",
          "Oligodendrocytes",
          "Astrocytes"
        ],
        "reliability": "Supported (HPA Brain Atlas)",
        "immunohistochemistryNote": "Peroxisomal punctate reactivity strongest in microglia, white-matter oligodendrocytes, and astrocytes.",
        "regionalProteinSummary": "High in Spinal Cord C1; Medium across neocortex, thalamus, and cerebellum."
      }
    },
    {
      "symbol": "ARSA",
      "name": "Arylsulfatase A",
      "domainId": "leukodystrophies",
      "secondaryDomains": [],
      "phenotype": "Metachromatic Leukodystrophy (MLD — vs Benign Pseudodeficiency Trap)",
      "inheritance": "Autosomal recessive",
      "mechanism": "Lysosomal sulfatide accumulation causing central and peripheral demyelination",
      "chrom": "chr22",
      "start": 50622754,
      "end": 50628152,
      "strand": "-",
      "transcript": "NM_000487.6",
      "ensemblId": "ENSG00000100299",
      "constraint": {
        "pli": 0.0,
        "loeuf": 1.18,
        "misZ": 0.65,
        "lofZ": -0.42,
        "interpretation": "Low LoF constraint (pLI = 0.00, LOEUF = 1.18) expected for an autosomal recessive lysosomal enzyme where carriers are asymptomatic and benign pseudodeficiency alleles are common (~7–15% AF)."
      },
      "mosaicism": {
        "isMosaicRelevant": false,
        "typicalVafRange": "Biallelic germline (~50% compound het or ~100% homozygous)",
        "bloodVafExpectation": "Germline blood DNA; enzyme assay confounded by pseudodeficiency",
        "caveatBadge": "PSEUDODEFICIENCY TRAP",
        "triageAlert": "CRITICAL ARSA PSEUDODEFICIENCY TRAP: Common benign allele p.Asn352Ser (rs2071421, often in cis with c.*96A>G) lowers leukocyte arylsulfatase A enzyme activity to 10–20% of normal WITHOUT causing metachromatic leukodystrophy! Never diagnose MLD on enzyme assay alone—verify elevated urinary sulfatides and biallelic pathogenic variants (e.g., p.Ile181Ser / I179S)."
      },
      "mosaicHotspots": [
        {
          "hgvsP": "p.Ile181Ser",
          "alias": "I179S",
          "hgvsC": "c.542T>G",
          "domain": "Sulfatase catalytic core (Pathogenic)"
        },
        {
          "hgvsP": "p.Asn352Ser",
          "alias": "N352S",
          "hgvsC": "c.1055A>G",
          "domain": "N-glycosylation site (Benign pseudodeficiency)"
        }
      ],
      "expressionByRegion": {
        "Frontal Cortex BA9": {
          "rnaTpm": 18.6,
          "log2TpmPlus1": 4.29,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.52,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Anterior Cingulate BA24": {
          "rnaTpm": 17.9,
          "log2TpmPlus1": 4.24,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.49,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cortex": {
          "rnaTpm": 19.4,
          "log2TpmPlus1": 4.35,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.55,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Hippocampus": {
          "rnaTpm": 17.2,
          "log2TpmPlus1": 4.19,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.46,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Amygdala": {
          "rnaTpm": 16.5,
          "log2TpmPlus1": 4.13,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.41,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Caudate": {
          "rnaTpm": 19.8,
          "log2TpmPlus1": 4.38,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.5,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Putamen": {
          "rnaTpm": 19.1,
          "log2TpmPlus1": 4.33,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.48,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Nucleus Accumbens": {
          "rnaTpm": 18.0,
          "log2TpmPlus1": 4.25,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.44,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Hypothalamus": {
          "rnaTpm": 21.4,
          "log2TpmPlus1": 4.49,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.47,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Thalamus": {
          "rnaTpm": 20.1,
          "log2TpmPlus1": 4.4,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.3,
          "qtlType": "None",
          "dataSource": "HPA / BrainSpan"
        },
        "Substantia Nigra": {
          "rnaTpm": 22.8,
          "log2TpmPlus1": 4.57,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.45,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellar Hemisphere": {
          "rnaTpm": 28.6,
          "log2TpmPlus1": 4.89,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.61,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellum": {
          "rnaTpm": 26.9,
          "log2TpmPlus1": 4.8,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.58,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Spinal Cord C1": {
          "rnaTpm": 31.4,
          "log2TpmPlus1": 5.02,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.64,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        }
      },
      "brainSpanTrajectory": {
        "peakVulnerabilityEpoch": "Infancy -> Early Childhood Sulfatide Turnover (0–5 yr)",
        "clinicalTrajectoryNote": "Steady fetal lysosomal baseline expands postnatally as myelin turnover accelerates (0–5 yr), coinciding with late-infantile and juvenile MLD presentation.",
        "series": {
          "neocortex": [
            3.8,
            3.9,
            4.0,
            4.2,
            4.3,
            4.3,
            4.3,
            4.3,
            4.3
          ],
          "cerebellum": [
            4.0,
            4.2,
            4.4,
            4.7,
            4.9,
            4.9,
            4.9,
            4.8,
            4.8
          ],
          "striatum": [
            3.7,
            3.8,
            4.0,
            4.2,
            4.3,
            4.3,
            4.3,
            4.3,
            4.2
          ],
          "whiteMatterSpinal": [
            3.9,
            4.1,
            4.4,
            4.8,
            5.1,
            5.1,
            5.1,
            5.0,
            5.0
          ]
        }
      },
      "qtlColocalization": {
        "leadEqtlTissue": "Brain Spinal Cord Cervical C-1 (GTEx v8)",
        "leadEqtlSnp": "rs2071421 / cis-PD haplotype",
        "eqtlNes": -0.64,
        "eqtlPval": "1.3e-15",
        "leadSqtlTissue": "Brain Cerebellar Hemisphere (GTEx v8)",
        "leadSqtlDetails": "3' UTR polyadenylation / mRNA stability cis-QTL",
        "sqtlNes": 0.41,
        "sqtlPval": "2.8e-8",
        "interpretation": "Massive negative cis-eQTL (|NES| = 0.64) on the benign pseudodeficiency haplotype quantitatively reduces ARSA mRNA/enzyme levels without crossing the clinical sulfatide-clearance threshold."
      },
      "hpaCellSpecificity": {
        "enrichedCellTypes": [
          "Oligodendrocytes",
          "Microglia",
          "Schwann/myelinating glia"
        ],
        "reliability": "Supported (HPA Brain Atlas)",
        "immunohistochemistryNote": "Lysosomal punctate reactivity across oligodendroglia, Purkinje cells, and spinal white-matter glia.",
        "regionalProteinSummary": "High in Spinal Cord C1 and Cerebellum; Medium across cerebral cortex & deep gray nuclei."
      }
    },
    {
      "symbol": "PLP1",
      "name": "Proteolipid Protein 1",
      "domainId": "leukodystrophies",
      "secondaryDomains": [],
      "phenotype": "Pelizaeus-Merzbacher Disease (PMD) & Spastic Paraplegia Type 2 (SPG2)",
      "inheritance": "X-linked recessive (copy-number duplication OR missense UPR toxicity)",
      "mechanism": "Major compact myelin structural protein misfolding / ER unfolded protein response or dosage overload",
      "chrom": "chrX",
      "start": 103773691,
      "end": 103792678,
      "strand": "+",
      "transcript": "NM_000533.5",
      "ensemblId": "ENSG00000123560",
      "constraint": {
        "pli": 0.88,
        "loeuf": 0.31,
        "misZ": 2.95,
        "lofZ": 3.12,
        "interpretation": "High dosage and missense sensitivity (LOEUF = 0.31, misZ = 2.95); both duplications (60–70% of PMD) and misfolding missense mutations cause severe hypomyelination."
      },
      "mosaicism": {
        "isMosaicRelevant": false,
        "typicalVafRange": "Hemizygous in males (~100%); heterozygous in carrier females",
        "bloodVafExpectation": "Detectable in blood; ALWAYS screen CNV/duplication at Xq22.2!",
        "caveatBadge": "POSTNATAL MYELIN SURGE",
        "triageAlert": "PLP1 exhibits a dramatic BrainSpan postnatal myelination surge from 24–37 PCW -> 2–5 yr (>500-fold TPM increase in white matter/spinal cord). Missense variants (e.g., p.Thr182Pro / legacy T181P) are paradoxically MORE severe than null deletions due to toxic oligodendrocyte ER retention; always include CNV/MLPA for Xq22.2 duplications."
      },
      "mosaicHotspots": [
        {
          "hgvsP": "p.Thr182Pro",
          "alias": "T181P",
          "hgvsC": "c.544A>C",
          "domain": "Extracellular loop / TM3-4 junction"
        }
      ],
      "expressionByRegion": {
        "Frontal Cortex BA9": {
          "rnaTpm": 295.4,
          "log2TpmPlus1": 8.21,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.31,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Anterior Cingulate BA24": {
          "rnaTpm": 340.8,
          "log2TpmPlus1": 8.42,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.29,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cortex": {
          "rnaTpm": 412.6,
          "log2TpmPlus1": 8.69,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.34,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Hippocampus": {
          "rnaTpm": 518.4,
          "log2TpmPlus1": 9.02,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.36,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Amygdala": {
          "rnaTpm": 465.2,
          "log2TpmPlus1": 8.86,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.28,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Caudate": {
          "rnaTpm": 690.5,
          "log2TpmPlus1": 9.43,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.35,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Putamen": {
          "rnaTpm": 742.0,
          "log2TpmPlus1": 9.54,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.33,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Nucleus Accumbens": {
          "rnaTpm": 588.4,
          "log2TpmPlus1": 9.2,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.3,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Hypothalamus": {
          "rnaTpm": 864.2,
          "log2TpmPlus1": 9.76,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.37,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Thalamus": {
          "rnaTpm": 780.0,
          "log2TpmPlus1": 9.61,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.22,
          "qtlType": "None",
          "dataSource": "HPA / BrainSpan"
        },
        "Substantia Nigra": {
          "rnaTpm": 1640.5,
          "log2TpmPlus1": 10.68,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.41,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellar Hemisphere": {
          "rnaTpm": 428.6,
          "log2TpmPlus1": 8.75,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.32,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellum": {
          "rnaTpm": 462.3,
          "log2TpmPlus1": 8.86,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.34,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Spinal Cord C1": {
          "rnaTpm": 3840.2,
          "log2TpmPlus1": 11.91,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.49,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        }
      },
      "brainSpanTrajectory": {
        "peakVulnerabilityEpoch": "Postnatal Myelination Surge (24–37 PCW -> 2–5 yr)",
        "clinicalTrajectoryNote": "Dramatic BrainSpan postnatal myelination expression surge: near-silent in early/mid fetal brain (8–21 PCW), initiating around 24–37 PCW and surging steeply across 0–1 yr -> 2–5 yr to reach extreme adult oligodendroglial abundance.",
        "series": {
          "neocortex": [
            0.4,
            0.7,
            2.1,
            6.2,
            8.6,
            8.8,
            8.8,
            8.7,
            8.6
          ],
          "cerebellum": [
            0.5,
            0.9,
            2.6,
            6.9,
            9.1,
            9.2,
            9.1,
            9.0,
            8.9
          ],
          "striatum": [
            0.4,
            0.8,
            2.4,
            6.6,
            9.3,
            9.4,
            9.4,
            9.3,
            9.2
          ],
          "whiteMatterSpinal": [
            0.6,
            1.3,
            3.8,
            8.4,
            11.4,
            11.7,
            11.8,
            11.8,
            11.7
          ]
        }
      },
      "qtlColocalization": {
        "leadEqtlTissue": "Brain Spinal Cord Cervical C-1 (GTEx v8)",
        "leadEqtlSnp": "rs1126707 (cis-eQTL)",
        "eqtlNes": 0.49,
        "eqtlPval": "8.4e-9",
        "leadSqtlTissue": "Brain Cortex (GTEx v8)",
        "leadSqtlDetails": "PLP1 vs DM20 alternative exon 3B splicing ratio",
        "sqtlNes": 0.28,
        "sqtlPval": "3.1e-5",
        "interpretation": "Developmentally regulated exon 3B splicing shifts from fetal DM20 isoform to postnatal full-length PLP1 during the 24–37 PCW -> 2–5 yr myelination surge."
      },
      "hpaCellSpecificity": {
        "enrichedCellTypes": [
          "Mature myelinating oligodendrocytes",
          "Myelin sheaths"
        ],
        "reliability": "Enhanced (HPA Brain Atlas)",
        "immunohistochemistryNote": "Intense white-matter tract myelin-sheath labeling in spinal cord, brainstem, internal capsule, and subcortical white matter.",
        "regionalProteinSummary": "Ultra-high in Spinal Cord C1, Substantia Nigra, and white-matter-rich diencephalon/cerebellum."
      }
    },
    {
      "symbol": "PSEN1",
      "name": "Presenilin 1",
      "domainId": "early-dementia",
      "secondaryDomains": [],
      "phenotype": "Autosomal-Dominant Early-Onset Alzheimer's Disease (EOFAD)",
      "inheritance": "Autosomal dominant (fully penetrant pathogenic missense variants)",
      "mechanism": "Altered gamma-secretase APP cleavage shifting Abeta42/Abeta40 ratio upward",
      "chrom": "chr14",
      "start": 73136418,
      "end": 73223691,
      "strand": "+",
      "transcript": "NM_000021.4",
      "ensemblId": "ENSG00000080815",
      "constraint": {
        "pli": 0.99,
        "loeuf": 0.22,
        "misZ": 3.88,
        "lofZ": 4.9,
        "interpretation": "Strong constraint (pLI = 0.99, LOEUF = 0.22, misZ = 3.88); pathogenic EOFAD missense alleles cluster in transmembrane helices altering processive carboxypeptidase cleavage."
      },
      "mosaicism": {
        "isMosaicRelevant": false,
        "typicalVafRange": "~50% heterozygous germline (rare somatic mosaicism reported in sporadic EOAD)",
        "bloodVafExpectation": "Detectable in blood DNA (~50% VAF)",
        "caveatBadge": "TRANSCORTICAL EOFAD",
        "triageAlert": "Almost all pathogenic PSEN1 EOFAD alleles are missense (including exon 9 splice-skipping deletions that preserve frame), whereas pure truncating alleles rarely cause classic EOFAD (linked instead to familial hidradenitis suppurativa). Evaluate transmembrane helix clustering and Abeta42/40 ratio shift."
      },
      "mosaicHotspots": [
        {
          "hgvsP": "p.Glu280Ala",
          "alias": "E280A",
          "hgvsC": "c.839A>C",
          "domain": "Transmembrane / cytoplasmic loop (Paisa founder mutation)"
        }
      ],
      "expressionByRegion": {
        "Frontal Cortex BA9": {
          "rnaTpm": 24.6,
          "log2TpmPlus1": 4.68,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.21,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Anterior Cingulate BA24": {
          "rnaTpm": 23.9,
          "log2TpmPlus1": 4.64,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.19,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cortex": {
          "rnaTpm": 26.2,
          "log2TpmPlus1": 4.77,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.23,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Hippocampus": {
          "rnaTpm": 24.8,
          "log2TpmPlus1": 4.69,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.2,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Amygdala": {
          "rnaTpm": 22.1,
          "log2TpmPlus1": 4.53,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.16,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Caudate": {
          "rnaTpm": 21.4,
          "log2TpmPlus1": 4.49,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.18,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Putamen": {
          "rnaTpm": 20.9,
          "log2TpmPlus1": 4.45,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.17,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Nucleus Accumbens": {
          "rnaTpm": 19.8,
          "log2TpmPlus1": 4.38,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.15,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Hypothalamus": {
          "rnaTpm": 22.5,
          "log2TpmPlus1": 4.55,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.18,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Thalamus": {
          "rnaTpm": 22.0,
          "log2TpmPlus1": 4.52,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.12,
          "qtlType": "None",
          "dataSource": "HPA / BrainSpan"
        },
        "Substantia Nigra": {
          "rnaTpm": 19.4,
          "log2TpmPlus1": 4.35,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.14,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Cerebellar Hemisphere": {
          "rnaTpm": 33.8,
          "log2TpmPlus1": 5.12,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.27,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellum": {
          "rnaTpm": 31.9,
          "log2TpmPlus1": 5.04,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.25,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Spinal Cord C1": {
          "rnaTpm": 23.2,
          "log2TpmPlus1": 4.6,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.17,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        }
      },
      "brainSpanTrajectory": {
        "peakVulnerabilityEpoch": "Young-to-Mature Adulthood Cortical Aging (20–40+ yr)",
        "clinicalTrajectoryNote": "Constitutively expressed across neocortex and hippocampus from early development through 40+ yr, underpinning progressive amyloidogenic deposition in young-to-mid adulthood (age 30–55 yr in E280A).",
        "series": {
          "neocortex": [
            4.5,
            4.6,
            4.5,
            4.4,
            4.5,
            4.6,
            4.7,
            4.8,
            4.9
          ],
          "cerebellum": [
            4.6,
            4.8,
            4.9,
            4.8,
            4.9,
            5.0,
            5.0,
            5.1,
            5.1
          ],
          "striatum": [
            4.2,
            4.3,
            4.3,
            4.2,
            4.3,
            4.4,
            4.4,
            4.5,
            4.5
          ],
          "whiteMatterSpinal": [
            4.0,
            4.1,
            4.2,
            4.1,
            4.2,
            4.3,
            4.3,
            4.4,
            4.4
          ]
        }
      },
      "qtlColocalization": {
        "leadEqtlTissue": "Brain Cerebellar Hemisphere (GTEx v8)",
        "leadEqtlSnp": "rs165932 (cis-eQTL)",
        "eqtlNes": 0.27,
        "eqtlPval": "7.2e-6",
        "leadSqtlTissue": "Brain Cortex (GTEx v8)",
        "leadSqtlDetails": "Minor exon 4/8 splice-isoform variation",
        "sqtlNes": 0.18,
        "sqtlPval": "1.2e-4",
        "interpretation": "Broadly consistent neocortical and hippocampal expression aligns with early medial temporal & default-mode network amyloid accumulation."
      },
      "hpaCellSpecificity": {
        "enrichedCellTypes": [
          "Cortical pyramidal neurons",
          "Hippocampal CA1 neurons",
          "Oligodendrocytes"
        ],
        "reliability": "Enhanced (HPA Brain Atlas)",
        "immunohistochemistryNote": "Endoplasmic reticulum/Golgi membrane staining prominently enriched in hippocampal and neocortical neurons.",
        "regionalProteinSummary": "High in Neocortex, Hippocampus, and Cerebellum; Medium in subcortical nuclei."
      }
    },
    {
      "symbol": "TARDBP",
      "name": "TAR DNA Binding Protein (TDP-43)",
      "domainId": "als-ftd",
      "secondaryDomains": [
        "early-dementia"
      ],
      "phenotype": "Amyotrophic Lateral Sclerosis (ALS10) / Frontotemporal Lobar Degeneration (FTLD-TDP)",
      "inheritance": "Autosomal dominant",
      "mechanism": "C-terminal prion-like low-complexity domain (LCD) phase separation & nuclear clearance",
      "chrom": "chr1",
      "start": 11012344,
      "end": 11030528,
      "strand": "+",
      "transcript": "NM_007375.4",
      "ensemblId": "ENSG00000120948",
      "constraint": {
        "pli": 1.0,
        "loeuf": 0.17,
        "misZ": 3.41,
        "lofZ": 5.88,
        "interpretation": "Extreme LoF constraint (pLI = 1.00, LOEUF = 0.17); however, pathogenic ALS/FTD alleles are missense variants almost exclusively concentrated in the C-terminal prion-like LCD (exon 6, codons 274–414)."
      },
      "mosaicism": {
        "isMosaicRelevant": false,
        "typicalVafRange": "~50% heterozygous germline",
        "bloodVafExpectation": "Detectable in blood DNA (~50% VAF)",
        "caveatBadge": "PRION-LIKE LCD HOTSPOT",
        "triageAlert": "Domain-aware triage is essential for TARDBP: >90% of pathogenic ALS/FTLD-TDP variants reside inside the C-terminal glycine-rich prion-like low-complexity domain (LCD, aa 274–414, exon 6), promoting abnormal cytoplasmic liquid-solid phase transition and cryptic exon splicing defects (e.g., STMN2, UNC13A)."
      },
      "mosaicHotspots": [
        {
          "hgvsP": "p.Met337Val",
          "alias": "M337V",
          "hgvsC": "c.1009A>G",
          "domain": "C-terminal prion-like LCD (exon 6)"
        }
      ],
      "expressionByRegion": {
        "Frontal Cortex BA9": {
          "rnaTpm": 42.5,
          "log2TpmPlus1": 5.44,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.24,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Anterior Cingulate BA24": {
          "rnaTpm": 40.8,
          "log2TpmPlus1": 5.39,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.22,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cortex": {
          "rnaTpm": 44.6,
          "log2TpmPlus1": 5.51,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.27,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Hippocampus": {
          "rnaTpm": 38.2,
          "log2TpmPlus1": 5.29,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.21,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Amygdala": {
          "rnaTpm": 34.9,
          "log2TpmPlus1": 5.17,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.18,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Caudate": {
          "rnaTpm": 36.1,
          "log2TpmPlus1": 5.21,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.2,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Putamen": {
          "rnaTpm": 35.4,
          "log2TpmPlus1": 5.19,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.19,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Nucleus Accumbens": {
          "rnaTpm": 33.8,
          "log2TpmPlus1": 5.12,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.17,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Hypothalamus": {
          "rnaTpm": 37.9,
          "log2TpmPlus1": 5.28,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.2,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Thalamus": {
          "rnaTpm": 36.5,
          "log2TpmPlus1": 5.23,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.13,
          "qtlType": "None",
          "dataSource": "HPA / BrainSpan"
        },
        "Substantia Nigra": {
          "rnaTpm": 31.2,
          "log2TpmPlus1": 5.01,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.16,
          "qtlType": "None",
          "dataSource": "GTEx v8"
        },
        "Cerebellar Hemisphere": {
          "rnaTpm": 68.4,
          "log2TpmPlus1": 6.12,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.34,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellum": {
          "rnaTpm": 64.9,
          "log2TpmPlus1": 6.04,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.32,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Spinal Cord C1": {
          "rnaTpm": 34.7,
          "log2TpmPlus1": 5.16,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.25,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        }
      },
      "brainSpanTrajectory": {
        "peakVulnerabilityEpoch": "Mature Adulthood Motor & Frontotemporal Maintenance (20–40+ yr)",
        "clinicalTrajectoryNote": "Constitutively high nuclear expression across all CNS compartments from fetal life into 40+ yr; age-dependent proteostasis stress unmasks TDP-43 cytoplasmic mislocalization in motor cortex, spinal C1 motor neurons, and frontotemporal cortex.",
        "series": {
          "neocortex": [
            5.6,
            5.7,
            5.6,
            5.4,
            5.4,
            5.4,
            5.5,
            5.5,
            5.6
          ],
          "cerebellum": [
            5.8,
            6.0,
            6.1,
            6.0,
            6.0,
            6.0,
            6.1,
            6.1,
            6.1
          ],
          "striatum": [
            5.3,
            5.4,
            5.3,
            5.1,
            5.1,
            5.2,
            5.2,
            5.2,
            5.2
          ],
          "whiteMatterSpinal": [
            5.1,
            5.2,
            5.2,
            5.0,
            5.0,
            5.1,
            5.1,
            5.2,
            5.2
          ]
        }
      },
      "qtlColocalization": {
        "leadEqtlTissue": "Brain Cortex (GTEx v8)",
        "leadEqtlSnp": "rs6663415 (cis-eQTL)",
        "eqtlNes": 0.27,
        "eqtlPval": "3.8e-6",
        "leadSqtlTissue": "Brain Cerebellar Hemisphere (GTEx v8)",
        "leadSqtlDetails": "3' UTR autoregulatory intron splicing sQTL",
        "sqtlNes": 0.34,
        "sqtlPval": "9.1e-8",
        "interpretation": "TDP-43 tightly autoregulates its own 3' UTR splicing; loss of nuclear TDP-43 triggers downstream cryptic exon inclusion in STMN2 and UNC13A."
      },
      "hpaCellSpecificity": {
        "enrichedCellTypes": [
          "Spinal alpha motor neurons",
          "Cortical pyramidal neurons",
          "Glial nuclei"
        ],
        "reliability": "Enhanced (HPA Brain Atlas)",
        "immunohistochemistryNote": "Strong nuclear positivity across virtually all cortical and spinal motor neurons (PMID: 32139519).",
        "regionalProteinSummary": "High across Neocortex, Hippocampus, Cerebellum, and Spinal Cord C1."
      }
    },
    {
      "symbol": "MAPT",
      "name": "Microtubule Associated Protein Tau",
      "domainId": "als-ftd",
      "secondaryDomains": [
        "early-dementia"
      ],
      "phenotype": "Frontotemporal Dementia (FTDP-17), Progressive Supranuclear Palsy (PSP), Corticobasal Degeneration",
      "inheritance": "Autosomal dominant (missense or exon 10 splice-site variants)",
      "mechanism": "Exon 10 4R/3R tau isoform splicing imbalance or microtubule-binding repeat fibril aggregation",
      "chrom": "chr17",
      "start": 45894554,
      "end": 46028333,
      "strand": "+",
      "transcript": "NM_005910.6",
      "ensemblId": "ENSG00000186868",
      "constraint": {
        "pli": 0.82,
        "loeuf": 0.38,
        "misZ": 2.42,
        "lofZ": 2.65,
        "interpretation": "Moderate global constraint (LOEUF = 0.38); pathogenic alleles act via dominant gain-of-function aggregation or splicing disruption rather than haploinsufficiency. 17q21.31 H1/H2 inversion polymorphism strongly modulates brain sQTL/eQTL architecture."
      },
      "mosaicism": {
        "isMosaicRelevant": false,
        "typicalVafRange": "~50% heterozygous germline",
        "bloodVafExpectation": "Detectable in blood DNA (~50% VAF)",
        "caveatBadge": "EXON 10 4R/3R sQTL LOCUS",
        "triageAlert": "MAPT exon 10 boundary & intron 10 splice variants (e.g., IVS10+16C>T, rs63751011) destabilize the regulatory RNA stem-loop, driving excessive 4-repeat (4R) over 3-repeat (3R) tau inclusion even without changing amino acid sequence! Always inspect synonymous and intronic flanking bases around exon 10."
      },
      "mosaicHotspots": [
        {
          "hgvsP": "IVS10+16C>T",
          "alias": "c.915+16C>T",
          "hgvsC": "c.915+16C>T",
          "domain": "Intron 10 splicing stem-loop (4R/3R sQTL)"
        }
      ],
      "expressionByRegion": {
        "Frontal Cortex BA9": {
          "rnaTpm": 118.4,
          "log2TpmPlus1": 6.9,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.78,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Anterior Cingulate BA24": {
          "rnaTpm": 112.6,
          "log2TpmPlus1": 6.83,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.72,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Cortex": {
          "rnaTpm": 126.8,
          "log2TpmPlus1": 7.0,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.81,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Hippocampus": {
          "rnaTpm": 108.4,
          "log2TpmPlus1": 6.77,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.74,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Amygdala": {
          "rnaTpm": 96.2,
          "log2TpmPlus1": 6.6,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.63,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Caudate": {
          "rnaTpm": 82.4,
          "log2TpmPlus1": 6.38,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.69,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Putamen": {
          "rnaTpm": 78.6,
          "log2TpmPlus1": 6.31,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.66,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Nucleus Accumbens": {
          "rnaTpm": 74.2,
          "log2TpmPlus1": 6.23,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.61,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Hypothalamus": {
          "rnaTpm": 88.5,
          "log2TpmPlus1": 6.48,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.65,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Thalamus": {
          "rnaTpm": 92.0,
          "log2TpmPlus1": 6.54,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.44,
          "qtlType": "None",
          "dataSource": "HPA / BrainSpan"
        },
        "Substantia Nigra": {
          "rnaTpm": 68.4,
          "log2TpmPlus1": 6.12,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.58,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellar Hemisphere": {
          "rnaTpm": 94.2,
          "log2TpmPlus1": 6.57,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.84,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellum": {
          "rnaTpm": 89.7,
          "log2TpmPlus1": 6.5,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.8,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Spinal Cord C1": {
          "rnaTpm": 56.8,
          "log2TpmPlus1": 5.85,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.52,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        }
      },
      "brainSpanTrajectory": {
        "peakVulnerabilityEpoch": "Postnatal 4R Isoform Switch & Adult Tauopathy (0 yr -> 40+ yr)",
        "clinicalTrajectoryNote": "Fetal brain expresses predominantly 3R tau (exon 10 skipped); after birth, exon 10 inclusion equilibrates to a 1:1 4R/3R ratio. Variants like IVS10+16C>T skew adult brain strongly toward 4R tau.",
        "series": {
          "neocortex": [
            6.4,
            6.7,
            6.9,
            6.8,
            6.8,
            6.9,
            6.9,
            7.0,
            7.0
          ],
          "cerebellum": [
            5.9,
            6.2,
            6.4,
            6.3,
            6.4,
            6.4,
            6.5,
            6.5,
            6.5
          ],
          "striatum": [
            5.8,
            6.1,
            6.2,
            6.1,
            6.2,
            6.2,
            6.3,
            6.3,
            6.3
          ],
          "whiteMatterSpinal": [
            5.2,
            5.4,
            5.6,
            5.6,
            5.7,
            5.8,
            5.8,
            5.9,
            5.9
          ]
        }
      },
      "qtlColocalization": {
        "leadEqtlTissue": "Brain Cortex (GTEx v8)",
        "leadEqtlSnp": "rs242557 / H1-H2 tagging (cis-eQTL)",
        "eqtlNes": 0.46,
        "eqtlPval": "2.1e-18",
        "leadSqtlTissue": "Brain Frontal Cortex BA9 & Cerebellum (GTEx v8)",
        "leadSqtlDetails": "Exon 10 & Exon 3 4R/3R splicing QTL (strongest brain sQTL locus at 17q21.31)",
        "sqtlNes": 0.84,
        "sqtlPval": "1.7e-34",
        "interpretation": "One of the strongest brain sQTL loci in GTEx v8 (|NES| up to 0.84): common H1/H2 haplotypes and rare IVS10+16C>T mutations converge on exon 10 4R/3R tau splicing balance."
      },
      "hpaCellSpecificity": {
        "enrichedCellTypes": [
          "Axonal compartments",
          "Cortical pyramidal neurons",
          "Oligodendrocytes (in PSP)"
        ],
        "reliability": "Enhanced (HPA Brain Atlas)",
        "immunohistochemistryNote": "Dense neuropil, axonal, and somatodendritic staining throughout neocortex, hippocampus, and basal ganglia.",
        "regionalProteinSummary": "High across Frontal Cortex BA9, Cortex, Hippocampus, Basal Ganglia, and Substantia Nigra."
      }
    },
    {
      "symbol": "GRN",
      "name": "Granulin Precursor (Progranulin)",
      "domainId": "als-ftd",
      "secondaryDomains": [
        "early-dementia"
      ],
      "phenotype": "FTLD-TDP (Progranulin Haploinsufficiency); Biallelic NCL11",
      "inheritance": "Autosomal dominant (haploinsufficiency); Autosomal recessive (NCL11)",
      "mechanism": "Nonsense-mediated mRNA decay reducing progranulin lysosomal function & driving microglial neuroinflammation",
      "chrom": "chr17",
      "start": 44345246,
      "end": 44353106,
      "strand": "+",
      "transcript": "NM_002087.4",
      "ensemblId": "ENSG00000030582",
      "constraint": {
        "pli": 1.0,
        "loeuf": 0.21,
        "misZ": 1.68,
        "lofZ": 4.72,
        "interpretation": "High LoF intolerance (pLI = 1.00, LOEUF = 0.21); heterozygous truncating alleles (e.g., p.Arg493*) cause FTLD-TDP via ~50% haploinsufficiency, whereas most benign missense VUS can be triaged via plasma/serum PGRN ELISA."
      },
      "mosaicism": {
        "isMosaicRelevant": false,
        "typicalVafRange": "~50% heterozygous germline",
        "bloodVafExpectation": "Detectable in blood DNA + plasma progranulin (PGRN) biomarker",
        "caveatBadge": "MICROGLIAL LYSOSOMAL",
        "triageAlert": "GRN shows striking microglial/lysosomal CNS enrichment rather than pure neuronal expression. Heterozygous LoF variants reduce circulating plasma/CSF progranulin by >=50%; missense VUS with normal plasma PGRN levels (>110 ng/mL) are usually non-haploinsufficient."
      },
      "mosaicHotspots": [
        {
          "hgvsP": "p.Arg493Ter",
          "alias": "R493*",
          "hgvsC": "c.1477C>T",
          "domain": "Granulin E repeat (NMD haploinsufficiency)"
        }
      ],
      "expressionByRegion": {
        "Frontal Cortex BA9": {
          "rnaTpm": 48.2,
          "log2TpmPlus1": 5.62,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.64,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Anterior Cingulate BA24": {
          "rnaTpm": 46.5,
          "log2TpmPlus1": 5.57,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.58,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cortex": {
          "rnaTpm": 51.4,
          "log2TpmPlus1": 5.71,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.66,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Hippocampus": {
          "rnaTpm": 54.8,
          "log2TpmPlus1": 5.8,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.59,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Amygdala": {
          "rnaTpm": 47.9,
          "log2TpmPlus1": 5.61,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.51,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Caudate": {
          "rnaTpm": 58.6,
          "log2TpmPlus1": 5.9,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.62,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Putamen": {
          "rnaTpm": 56.2,
          "log2TpmPlus1": 5.84,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.6,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Nucleus Accumbens": {
          "rnaTpm": 50.4,
          "log2TpmPlus1": 5.68,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.54,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Hypothalamus": {
          "rnaTpm": 62.1,
          "log2TpmPlus1": 5.98,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.57,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Thalamus": {
          "rnaTpm": 55.0,
          "log2TpmPlus1": 5.81,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.35,
          "qtlType": "None",
          "dataSource": "HPA / BrainSpan"
        },
        "Substantia Nigra": {
          "rnaTpm": 74.8,
          "log2TpmPlus1": 6.24,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.68,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellar Hemisphere": {
          "rnaTpm": 49.2,
          "log2TpmPlus1": 5.65,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.55,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellum": {
          "rnaTpm": 46.8,
          "log2TpmPlus1": 5.58,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.53,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Spinal Cord C1": {
          "rnaTpm": 86.4,
          "log2TpmPlus1": 6.45,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.71,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        }
      },
      "brainSpanTrajectory": {
        "peakVulnerabilityEpoch": "Adult Microglial Activation & Aging (20–40+ yr)",
        "clinicalTrajectoryNote": "Moderate prenatal expression increases in adulthood and aging alongside microglial/lysosomal maturation, mirroring adult-onset FTD-TDP (45–70 yr).",
        "series": {
          "neocortex": [
            4.6,
            4.7,
            4.8,
            5.0,
            5.2,
            5.3,
            5.5,
            5.7,
            5.9
          ],
          "cerebellum": [
            4.5,
            4.6,
            4.7,
            4.9,
            5.1,
            5.2,
            5.4,
            5.5,
            5.6
          ],
          "striatum": [
            4.7,
            4.8,
            4.9,
            5.1,
            5.3,
            5.5,
            5.6,
            5.8,
            6.0
          ],
          "whiteMatterSpinal": [
            4.8,
            5.0,
            5.2,
            5.5,
            5.8,
            6.0,
            6.2,
            6.4,
            6.6
          ]
        }
      },
      "qtlColocalization": {
        "leadEqtlTissue": "Brain Substantia Nigra & Spinal Cord C1 (GTEx v8)",
        "leadEqtlSnp": "rs5848 (3' UTR miRNA binding / cis-eQTL)",
        "eqtlNes": -0.68,
        "eqtlPval": "3.4e-22",
        "leadSqtlTissue": "Brain Cortex (GTEx v8)",
        "leadSqtlDetails": "Minor lysosomal UTR isoform variation",
        "sqtlNes": 0.22,
        "sqtlPval": "6.1e-5",
        "interpretation": "Strong brain cis-eQTL (rs5848; |NES| = 0.64–0.71) modulates progranulin abundance and modifies FTD-TDP / AD neuroinflammatory risk."
      },
      "hpaCellSpecificity": {
        "enrichedCellTypes": [
          "Microglia (dominant CNS source)",
          "Perivascular macrophages",
          "Cortical neurons"
        ],
        "reliability": "Enhanced (HPA Brain Atlas)",
        "immunohistochemistryNote": "Strong lysosomal immunoreactivity in microglia and activated macrophages across cortical white/gray junctions and substantia nigra.",
        "regionalProteinSummary": "High in Substantia Nigra, Spinal Cord C1, Hippocampus, and Basal Ganglia."
      }
    },
    {
      "symbol": "SCN1A",
      "name": "Sodium Voltage-Gated Channel Alpha Subunit 1 (NaV1.1)",
      "domainId": "epileptic-encephalopathies",
      "secondaryDomains": [
        "fcd-mtor"
      ],
      "phenotype": "Dravet Syndrome (SMEI), GEFS+, Poison-Exon 20N Splicing Encephalopathy",
      "inheritance": "Autosomal dominant (typically de novo haploinsufficiency)",
      "mechanism": "Loss of NaV1.1 sodium channel excitability selectively impairing parvalbumin-positive GABAergic interneurons",
      "chrom": "chr2",
      "start": 165984641,
      "end": 166149214,
      "strand": "-",
      "transcript": "NM_001165963.4",
      "ensemblId": "ENSG00000144285",
      "constraint": {
        "pli": 1.0,
        "loeuf": 0.09,
        "misZ": 5.48,
        "lofZ": 8.95,
        "interpretation": "Extreme LoF & missense constraint (pLI = 1.00, LOEUF = 0.09, misZ = 5.48); one of the most constrained ion-channel genes in the human genome."
      },
      "mosaicism": {
        "isMosaicRelevant": true,
        "typicalVafRange": "~50% de novo germline (up to ~8–10% parental gonosomal mosaicism)",
        "bloodVafExpectation": "Germline ~50% in blood; DEEP-INTRONIC 20N variants MISSED by standard WES!",
        "caveatBadge": "POISON-EXON 20N",
        "triageAlert": "CRITICAL SCN1A POISON-EXON 20N NOTE: Deep-intronic variants in intron 20 (chr2:166007230–166007293) prevent developmental exclusion of conserved poison exon 20N, locking premature stop codons and causing NMD haploinsufficiency (Dravet syndrome). Standard exome capture (WES) misses intron 20N unless WGS or targeted deep-intronic sequencing is used; ASO therapeutics specifically target 20N skipping!"
      },
      "mosaicHotspots": [
        {
          "hgvsP": "p.Arg1648His",
          "alias": "R1648H",
          "hgvsC": "c.4943G>A",
          "domain": "DIV S4 voltage sensor (GEFS+ / Dravet)"
        },
        {
          "hgvsP": "IVS20N splicing VUS",
          "alias": "Exon 20N",
          "hgvsC": "c.4002+2451G>A",
          "domain": "Intron 20 poison exon 20N regulatory region"
        }
      ],
      "expressionByRegion": {
        "Frontal Cortex BA9": {
          "rnaTpm": 18.9,
          "log2TpmPlus1": 4.31,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.54,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Anterior Cingulate BA24": {
          "rnaTpm": 17.4,
          "log2TpmPlus1": 4.2,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.48,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Cortex": {
          "rnaTpm": 20.6,
          "log2TpmPlus1": 4.43,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.59,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Hippocampus": {
          "rnaTpm": 15.8,
          "log2TpmPlus1": 4.07,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.45,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Amygdala": {
          "rnaTpm": 13.9,
          "log2TpmPlus1": 3.9,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.36,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Caudate": {
          "rnaTpm": 12.6,
          "log2TpmPlus1": 3.77,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.39,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Putamen": {
          "rnaTpm": 12.1,
          "log2TpmPlus1": 3.71,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.37,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Nucleus Accumbens": {
          "rnaTpm": 11.4,
          "log2TpmPlus1": 3.63,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.34,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Hypothalamus": {
          "rnaTpm": 13.5,
          "log2TpmPlus1": 3.86,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.38,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Thalamus": {
          "rnaTpm": 16.2,
          "log2TpmPlus1": 4.1,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.25,
          "qtlType": "None",
          "dataSource": "HPA / BrainSpan"
        },
        "Substantia Nigra": {
          "rnaTpm": 14.8,
          "log2TpmPlus1": 3.98,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.33,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellar Hemisphere": {
          "rnaTpm": 21.4,
          "log2TpmPlus1": 4.49,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.51,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Cerebellum": {
          "rnaTpm": 19.7,
          "log2TpmPlus1": 4.37,
          "hpaProteinLevel": "High",
          "hpaScore": 3,
          "qtlAbsNes": 0.47,
          "qtlType": "sQTL",
          "dataSource": "GTEx v8"
        },
        "Spinal Cord C1": {
          "rnaTpm": 13.2,
          "log2TpmPlus1": 3.83,
          "hpaProteinLevel": "Medium",
          "hpaScore": 2,
          "qtlAbsNes": 0.31,
          "qtlType": "eQTL",
          "dataSource": "GTEx v8"
        }
      },
      "brainSpanTrajectory": {
        "peakVulnerabilityEpoch": "Infancy -> Early Childhood Interneuron Switch (0–5 yr)",
        "clinicalTrajectoryNote": "In fetal life (8–21 PCW), high poison-exon 20N inclusion keeps full-length SCN1A low. Around birth -> 0–1 yr -> 2–5 yr, exon 20N exclusion switches ON mature NaV1.1 expression in fast-spiking interneurons—precisely matching febrile/afebrile Dravet onset at 4–8 months of age.",
        "series": {
          "neocortex": [
            1.1,
            1.8,
            3.1,
            4.6,
            5.2,
            5.3,
            5.2,
            5.1,
            5.0
          ],
          "cerebellum": [
            1.3,
            2.0,
            3.4,
            4.9,
            5.4,
            5.4,
            5.3,
            5.2,
            5.1
          ],
          "striatum": [
            1.0,
            1.5,
            2.6,
            3.9,
            4.4,
            4.5,
            4.4,
            4.3,
            4.2
          ],
          "whiteMatterSpinal": [
            0.9,
            1.4,
            2.4,
            3.7,
            4.1,
            4.2,
            4.1,
            4.0,
            4.0
          ]
        }
      },
      "qtlColocalization": {
        "leadEqtlTissue": "Brain Cortex (GTEx v8)",
        "leadEqtlSnp": "rs6732655 (cis-eQTL)",
        "eqtlNes": 0.42,
        "eqtlPval": "1.4e-8",
        "leadSqtlTissue": "Brain Cortex & Frontal Cortex BA9 (GTEx v8)",
        "leadSqtlDetails": "Exon 5N / Intron 20N poison-exon alternative splicing QTL",
        "sqtlNes": 0.59,
        "sqtlPval": "6.8e-12",
        "interpretation": "High cortical sQTL signal reflects tightly governed developmental splicing across exon 5N and poison exon 20N; non-coding intronic variants disrupting 20N exclusion cause full Dravet haploinsufficiency."
      },
      "hpaCellSpecificity": {
        "enrichedCellTypes": [
          "Parvalbumin+ GABAergic interneurons",
          "Cortical inhibitory basket cells",
          "Purkinje neurons"
        ],
        "reliability": "Enhanced (HPA Brain Atlas)",
        "immunohistochemistryNote": "Axon initial segment & somatodendritic localization selectively enriched in cortical and cerebellar inhibitory interneurons.",
        "regionalProteinSummary": "High across Frontal Cortex BA9, ACC BA24, Cortex, Hippocampus, Thalamus, and Cerebellum."
      }
    }
  ],
  "variants": [
    {
      "id": "var-mtor-s2215f",
      "gene": "MTOR",
      "domainId": "fcd-mtor",
      "hgvsP": "p.Ser2215Phe",
      "alias": "S2215F",
      "hgvsC": "c.6644C>T",
      "transcript": "NM_004958.4",
      "chrom": "chr1",
      "pos": 11124516,
      "ref": "G",
      "alt": "A",
      "grch38Coord": "chr1:11124516:G>A",
      "rsid": "",
      "clinvarVariationId": "156703",
      "clinicalSignificance": "Pathogenic",
      "reviewStars": 3,
      "reviewStatus": "reviewed by expert panel",
      "isMosaic": true,
      "vafRange": "1–12% (brain-mosaic FCD II; 0% blood)",
      "sqtlFlag": false,
      "qtlNes": 0.14,
      "qtlSignal": "Somatic kinase catalytic gain-of-function (pS6 hyperphosphorylation)",
      "clinicalNote": "Most recurrent brain-mosaic hotspot in Focal Cortical Dysplasia Type II (FCD IIb/IIa). Induces constitutive mTORC1 activation in dysmorphic neurons & balloon cells; absent from peripheral blood DNA.",
      "allowLiveSignificanceOverwrite": false,
      "clinvarRawClassification": "Pathogenic"
    },
    {
      "id": "var-mtor-s2215y",
      "gene": "MTOR",
      "domainId": "fcd-mtor",
      "hgvsP": "p.Ser2215Tyr",
      "alias": "S2215Y",
      "hgvsC": "c.6644C>A",
      "transcript": "NM_004958.4",
      "chrom": "chr1",
      "pos": 11124516,
      "ref": "G",
      "alt": "T",
      "grch38Coord": "chr1:11124516:G>T",
      "rsid": "",
      "clinvarVariationId": "376129",
      "clinicalSignificance": "Pathogenic",
      "reviewStars": 3,
      "reviewStatus": "reviewed by expert panel",
      "isMosaic": true,
      "vafRange": "1–10% (brain-mosaic FCD II; 0% blood)",
      "sqtlFlag": false,
      "qtlNes": 0.14,
      "qtlSignal": "Somatic kinase catalytic gain-of-function (pS6 hyperphosphorylation)",
      "clinicalNote": "Recurrent somatic activating substitution at codon 2215 causing FCD II and hemimegalencephaly; undetectable in standard peripheral blood WES.",
      "allowLiveSignificanceOverwrite": false,
      "clinvarRawClassification": "Pathogenic"
    },
    {
      "id": "var-depdc5-r239x",
      "gene": "DEPDC5",
      "domainId": "fcd-mtor",
      "hgvsP": "p.Arg239Ter",
      "alias": "R239*",
      "hgvsC": "c.715C>T",
      "transcript": "NM_001242896.3",
      "chrom": "chr22",
      "pos": 31792765,
      "ref": "C",
      "alt": "T",
      "grch38Coord": "chr22:31792765:C>T",
      "rsid": "rs587776976",
      "clinvarVariationId": "50824",
      "clinicalSignificance": "Pathogenic",
      "reviewStars": 2,
      "reviewStatus": "criteria provided, multiple submitters, no conflicts",
      "isMosaic": true,
      "vafRange": "~50% germline (+ focal cortical somatic second-hit / LOH)",
      "sqtlFlag": false,
      "qtlNes": 0.28,
      "qtlSignal": "GATOR1 NMD loss + two-hit cortical mTORC1 disinhibition",
      "clinicalNote": "Canonical GATOR1 truncating mutation causing familial focal epilepsy with variable foci and FCD IIa via germline first-hit plus brain-restricted somatic second-hit.",
      "allowLiveSignificanceOverwrite": true,
      "clinvarRawClassification": "Pathogenic"
    },
    {
      "id": "var-depdc5-r485q",
      "gene": "DEPDC5",
      "domainId": "fcd-mtor",
      "hgvsP": "p.Arg485Gln",
      "alias": "R485Q",
      "hgvsC": "c.1454G>A",
      "transcript": "NM_001242896.3",
      "chrom": "chr22",
      "pos": 31815000,
      "ref": "G",
      "alt": "A",
      "grch38Coord": "chr22:31815000:G>A",
      "rsid": "",
      "clinvarVariationId": "264757",
      "clinicalSignificance": "Uncertain significance (VUS)",
      "reviewStars": 1,
      "reviewStatus": "criteria provided, single submitter",
      "isMosaic": false,
      "vafRange": "~50% heterozygous germline",
      "sqtlFlag": false,
      "qtlNes": 0.24,
      "qtlSignal": "SHEN-domain missense VUS (functional mTORC1 rescue assay needed)",
      "clinicalNote": "Representative DEPDC5 missense VUS reported in familial focal/temporal lobe epilepsy cohorts; requires segregation, gnomAD AF review, and GATOR1 functional assay before actionable clinical upgrading.",
      "allowLiveSignificanceOverwrite": false,
      "clinvarRawClassification": "Uncertain significance"
    },
    {
      "id": "var-slc35a2-s304p",
      "gene": "SLC35A2",
      "domainId": "fcd-mtor",
      "hgvsP": "p.Ser304Pro",
      "alias": "S304P",
      "hgvsC": "c.910T>C",
      "transcript": "NM_005660.3",
      "chrom": "chrX",
      "pos": 48904999,
      "ref": "A",
      "alt": "G",
      "grch38Coord": "chrX:48904999:A>G",
      "rsid": "",
      "clinvarVariationId": "1344884",
      "clinicalSignificance": "Pathogenic/Likely pathogenic",
      "reviewStars": 0,
      "reviewStatus": "no assertion criteria provided",
      "isMosaic": true,
      "vafRange": "2–25% (MOGHE brain mosaic; 0% blood)",
      "sqtlFlag": false,
      "qtlNes": 0.25,
      "qtlSignal": "Brain-mosaic Golgi UDP-galactose transport loss (MOGHE)",
      "clinicalNote": "Recurrent X-linked brain somatic variant driving MOGHE (oligodendroglial hyperplasia + intractable frontal epilepsy). Negative in blood; confirmed in resected epileptogenic cortex.",
      "allowLiveSignificanceOverwrite": false,
      "clinvarRawClassification": "Likely pathogenic"
    },
    {
      "id": "var-tsc2-r611q",
      "gene": "TSC2",
      "domainId": "fcd-mtor",
      "hgvsP": "p.Arg611Gln",
      "alias": "R611Q",
      "hgvsC": "c.1832G>A",
      "transcript": "NM_000548.5",
      "chrom": "chr16",
      "pos": 2070571,
      "ref": "G",
      "alt": "A",
      "grch38Coord": "chr16:2070571:G>A",
      "rsid": "rs28934872",
      "clinvarVariationId": "12397",
      "clinicalSignificance": "Pathogenic/Likely pathogenic",
      "reviewStars": 2,
      "reviewStatus": "criteria provided, multiple submitters, no conflicts",
      "isMosaic": false,
      "vafRange": "~50% germline (screen high-depth UMI if NMI mosaic suspected)",
      "sqtlFlag": false,
      "qtlNes": 0.22,
      "qtlSignal": "Disrupts TSC1-TSC2 complex stabilization of tuberin",
      "clinicalNote": "Classic recurrent pathogenic TSC2 missense mutation causing Tuberous Sclerosis Complex with cortical tubers, SEGA, and infantile spasms.",
      "allowLiveSignificanceOverwrite": true,
      "clinvarRawClassification": "Pathogenic/Likely pathogenic"
    },
    {
      "id": "var-pik3ca-h1047r",
      "gene": "PIK3CA",
      "domainId": "fcd-mtor",
      "hgvsP": "p.His1047Arg",
      "alias": "H1047R",
      "hgvsC": "c.3140A>G",
      "transcript": "NM_006218.4",
      "chrom": "chr3",
      "pos": 179234297,
      "ref": "A",
      "alt": "G",
      "grch38Coord": "chr3:179234297:A>G",
      "rsid": "rs121913279",
      "clinvarVariationId": "13652",
      "clinicalSignificance": "Pathogenic",
      "reviewStars": 3,
      "reviewStatus": "reviewed by expert panel",
      "isMosaic": true,
      "vafRange": "3–30% (HME / FCD IIa brain mosaic; 0% blood)",
      "sqtlFlag": false,
      "qtlNes": 0.18,
      "qtlSignal": "Constitutive p110-alpha kinase activation (AKT-mTOR overdrive)",
      "clinicalNote": "Post-zygotic kinase-domain hotspot causing hemimegalencephaly (HME) and focal cortical dysplasia; targets PI3K-AKT-mTOR axis (alpelisib / everolimus biology).",
      "allowLiveSignificanceOverwrite": true,
      "clinvarRawClassification": "Pathogenic"
    },
    {
      "id": "var-gfap-r239c",
      "gene": "GFAP",
      "domainId": "leukodystrophies",
      "hgvsP": "p.Arg239Cys",
      "alias": "R239C",
      "hgvsC": "c.715C>T",
      "transcript": "NM_002055.5",
      "chrom": "chr17",
      "pos": 44913334,
      "ref": "G",
      "alt": "A",
      "grch38Coord": "chr17:44913334:G>A",
      "rsid": "rs63750537",
      "clinvarVariationId": "16167",
      "clinicalSignificance": "Pathogenic",
      "reviewStars": 3,
      "reviewStatus": "reviewed by expert panel",
      "isMosaic": false,
      "vafRange": "~50% heterozygous de novo germline",
      "sqtlFlag": false,
      "qtlNes": 0.56,
      "qtlSignal": "Astrocytic intermediate filament aggregation (Rosenthal fibers)",
      "clinicalNote": "Severe infantile/early-onset Alexander disease hotspot driving profound astrocytic Rosenthal fiber accumulation, frontal leukodystrophy, and cervical/brainstem involvement.",
      "allowLiveSignificanceOverwrite": true,
      "clinvarRawClassification": "Pathogenic"
    },
    {
      "id": "var-abcd1-r617h",
      "gene": "ABCD1",
      "domainId": "leukodystrophies",
      "hgvsP": "p.Arg617His",
      "alias": "R617H",
      "hgvsC": "c.1850G>A",
      "transcript": "NM_000033.4",
      "chrom": "chrX",
      "pos": 153743056,
      "ref": "G",
      "alt": "A",
      "grch38Coord": "chrX:153743056:G>A",
      "rsid": "rs11146842",
      "clinvarVariationId": "11312",
      "clinicalSignificance": "Pathogenic",
      "reviewStars": 3,
      "reviewStatus": "reviewed by expert panel",
      "isMosaic": false,
      "vafRange": "Hemizygous (males) / heterozygous (females)",
      "sqtlFlag": false,
      "qtlNes": 0.38,
      "qtlSignal": "Peroxisomal ALDP ATPase failure -> VLCFA elevation",
      "clinicalNote": "ClinGen Peroxisomal VCEP vetted pathogenic ABCD1 missense allele in the ABC nucleotide-binding domain causing X-linked adrenoleukodystrophy.",
      "allowLiveSignificanceOverwrite": true,
      "clinvarRawClassification": "Pathogenic"
    },
    {
      "id": "var-arsa-i179s",
      "gene": "ARSA",
      "domainId": "leukodystrophies",
      "hgvsP": "p.Ile181Ser",
      "alias": "I179S",
      "hgvsC": "c.542T>G (legacy c.536T>G)",
      "transcript": "NM_000487.6",
      "chrom": "chr22",
      "pos": 50626976,
      "ref": "A",
      "alt": "C",
      "grch38Coord": "chr22:50626976:A>C",
      "rsid": "rs74315457",
      "clinvarVariationId": "3057",
      "clinicalSignificance": "Pathogenic/Likely pathogenic",
      "reviewStars": 2,
      "reviewStatus": "criteria provided, multiple submitters, no conflicts",
      "isMosaic": false,
      "vafRange": "Biallelic recessive (~50% het / 100% hom)",
      "sqtlFlag": false,
      "qtlNes": 0.52,
      "qtlSignal": "True enzymatic ARSA deficiency -> urinary sulfatide buildup",
      "clinicalNote": "Recurrent pathogenic adult/juvenile metachromatic leukodystrophy (MLD) allele (historically labeled I179S); must be distinguished from pseudodeficiency alleles.",
      "allowLiveSignificanceOverwrite": true,
      "clinvarRawClassification": "Pathogenic/Likely pathogenic"
    },
    {
      "id": "var-arsa-n352s",
      "gene": "ARSA",
      "domainId": "leukodystrophies",
      "hgvsP": "p.Asn352Ser",
      "alias": "N352S",
      "hgvsC": "c.1055A>G",
      "transcript": "NM_000487.6",
      "chrom": "chr22",
      "pos": 50625988,
      "ref": "T",
      "alt": "C",
      "grch38Coord": "chr22:50625988:T>C",
      "rsid": "rs2071421",
      "clinvarVariationId": "3050",
      "clinicalSignificance": "Benign (Pseudodeficiency trap)",
      "reviewStars": 2,
      "reviewStatus": "criteria provided, multiple submitters, no conflicts",
      "isMosaic": false,
      "vafRange": "Common germline polymorphism (~7–15% allele frequency)",
      "sqtlFlag": false,
      "qtlNes": 0.64,
      "qtlSignal": "eQTL/PD haplotype lowers leukocyte enzyme activity WITHOUT MLD",
      "clinicalNote": "CLASSIC PSEUDODEFICIENCY TRAP: Abolishes an N-glycosylation site and lowers biochemical ARSA enzyme activity to 10–20% of normal without causing metachromatic leukodystrophy. Normal urinary sulfatides rule out MLD.",
      "allowLiveSignificanceOverwrite": false,
      "clinvarRawClassification": "Benign/Likely benign; other"
    },
    {
      "id": "var-plp1-t181p",
      "gene": "PLP1",
      "domainId": "leukodystrophies",
      "hgvsP": "p.Thr182Pro",
      "alias": "T181P",
      "hgvsC": "c.544A>C",
      "transcript": "NM_000533.5",
      "chrom": "chrX",
      "pos": 103787888,
      "ref": "A",
      "alt": "C",
      "grch38Coord": "chrX:103787888:A>C",
      "rsid": "",
      "clinvarVariationId": "11079",
      "clinicalSignificance": "Pathogenic",
      "reviewStars": 0,
      "reviewStatus": "no assertion criteria provided",
      "isMosaic": false,
      "vafRange": "Hemizygous (males) / heterozygous (females)",
      "sqtlFlag": false,
      "qtlNes": 0.49,
      "qtlSignal": "Toxic misfolding during 24–37 PCW -> 2–5 yr myelination surge",
      "clinicalNote": "Classic Pelizaeus-Merzbacher disease (PMD) misfolding missense allele (historically cited as T181P in mature protein numbering); triggers oligodendrocyte ER unfolded protein response during postnatal myelination.",
      "allowLiveSignificanceOverwrite": true,
      "clinvarRawClassification": "Pathogenic"
    },
    {
      "id": "var-psen1-e280a",
      "gene": "PSEN1",
      "domainId": "early-dementia",
      "hgvsP": "p.Glu280Ala",
      "alias": "E280A",
      "hgvsC": "c.839A>C",
      "transcript": "NM_000021.4",
      "chrom": "chr14",
      "pos": 73198100,
      "ref": "A",
      "alt": "C",
      "grch38Coord": "chr14:73198100:A>C",
      "rsid": "rs63750231",
      "clinvarVariationId": "18131",
      "clinicalSignificance": "Pathogenic",
      "reviewStars": 1,
      "reviewStatus": "criteria provided, single submitter",
      "isMosaic": false,
      "vafRange": "~50% heterozygous germline",
      "sqtlFlag": false,
      "qtlNes": 0.27,
      "qtlSignal": "Gamma-secretase processivity defect (elevated Abeta42/40)",
      "clinicalNote": "Landmark Colombian Paisa founder mutation causing fully penetrant autosomal-dominant early-onset Alzheimer's disease (mean symptom onset ~49 yr).",
      "allowLiveSignificanceOverwrite": true,
      "clinvarRawClassification": "Pathogenic"
    },
    {
      "id": "var-tardbp-m337v",
      "gene": "TARDBP",
      "domainId": "als-ftd",
      "hgvsP": "p.Met337Val",
      "alias": "M337V",
      "hgvsC": "c.1009A>G",
      "transcript": "NM_007375.4",
      "chrom": "chr1",
      "pos": 11022418,
      "ref": "A",
      "alt": "G",
      "grch38Coord": "chr1:11022418:A>G",
      "rsid": "rs121909322",
      "clinvarVariationId": "5228",
      "clinicalSignificance": "Pathogenic/Likely pathogenic",
      "reviewStars": 2,
      "reviewStatus": "criteria provided, multiple submitters, no conflicts",
      "isMosaic": false,
      "vafRange": "~50% heterozygous germline",
      "sqtlFlag": false,
      "qtlNes": 0.34,
      "qtlSignal": "C-terminal LCD aggregation & cryptic exon splicing pathology",
      "clinicalNote": "Prototypical familial ALS / FTLD-TDP missense allele inside the C-terminal prion-like low-complexity domain (LCD) driving TDP-43 cytoplasmic aggregates.",
      "allowLiveSignificanceOverwrite": true,
      "clinvarRawClassification": "Pathogenic/Likely pathogenic"
    },
    {
      "id": "var-mapt-ivs10",
      "gene": "MAPT",
      "domainId": "als-ftd",
      "hgvsP": "IVS10+16C>T",
      "alias": "IVS10+16C>T",
      "hgvsC": "c.915+16C>T",
      "transcript": "NM_005910.6",
      "chrom": "chr17",
      "pos": 46010418,
      "ref": "C",
      "alt": "T",
      "grch38Coord": "chr17:46010418:C>T",
      "rsid": "rs63751011",
      "clinvarVariationId": "98222",
      "clinicalSignificance": "Pathogenic",
      "reviewStars": 2,
      "reviewStatus": "criteria provided, multiple submitters, no conflicts",
      "isMosaic": false,
      "vafRange": "~50% heterozygous germline",
      "sqtlFlag": true,
      "qtlNes": 0.84,
      "qtlSignal": "sQTL Exon 10 4R/3R stem-loop destabilization (|NES| = 0.84)",
      "clinicalNote": "Benchmark non-coding intronic sQTL mutation causing FTD / PSP by destabilizing the exon 10 RNA stem-loop and shifting brain tau transcripts toward 4R isoforms.",
      "allowLiveSignificanceOverwrite": true,
      "clinvarRawClassification": "Pathogenic"
    },
    {
      "id": "var-grn-r493x",
      "gene": "GRN",
      "domainId": "als-ftd",
      "hgvsP": "p.Arg493Ter",
      "alias": "R493*",
      "hgvsC": "c.1477C>T",
      "transcript": "NM_002087.4",
      "chrom": "chr17",
      "pos": 44352404,
      "ref": "C",
      "alt": "T",
      "grch38Coord": "chr17:44352404:C>T",
      "rsid": "rs63751294",
      "clinvarVariationId": "16014",
      "clinicalSignificance": "Pathogenic",
      "reviewStars": 2,
      "reviewStatus": "criteria provided, multiple submitters, no conflicts",
      "isMosaic": false,
      "vafRange": "~50% heterozygous germline",
      "sqtlFlag": false,
      "qtlNes": 0.68,
      "qtlSignal": "NMD haploinsufficiency (~50% plasma/CSF PGRN depletion)",
      "clinicalNote": "Most frequent pathogenic GRN founder nonsense variant in FTD-TDP; triggers nonsense-mediated mRNA decay with dramatic reduction in plasma and CSF progranulin.",
      "allowLiveSignificanceOverwrite": true,
      "clinvarRawClassification": "Pathogenic"
    },
    {
      "id": "var-scn1a-r1648h",
      "gene": "SCN1A",
      "domainId": "epileptic-encephalopathies",
      "hgvsP": "p.Arg1648His",
      "alias": "R1648H",
      "hgvsC": "c.4943G>A",
      "transcript": "NM_001165963.4",
      "chrom": "chr2",
      "pos": 165992332,
      "ref": "C",
      "alt": "T",
      "grch38Coord": "chr2:165992332:C>T",
      "rsid": "rs121918622",
      "clinvarVariationId": "12882",
      "clinicalSignificance": "Pathogenic",
      "reviewStars": 2,
      "reviewStatus": "criteria provided, multiple submitters, no conflicts",
      "isMosaic": false,
      "vafRange": "~50% heterozygous germline",
      "sqtlFlag": false,
      "qtlNes": 0.42,
      "qtlSignal": "NaV1.1 DIV S4 voltage-sensor gating defect in interneurons",
      "clinicalNote": "Canonical GEFS+ / Dravet spectrum missense mutation altering fast inactivation of NaV1.1 channels selectively in GABAergic interneurons.",
      "allowLiveSignificanceOverwrite": true,
      "clinvarRawClassification": "Pathogenic"
    },
    {
      "id": "var-scn1a-ivs20n",
      "gene": "SCN1A",
      "domainId": "epileptic-encephalopathies",
      "hgvsP": "IVS20N splicing VUS",
      "alias": "IVS20N",
      "hgvsC": "c.4002+2451G>A",
      "transcript": "NM_001165963.4",
      "chrom": "chr2",
      "pos": 166007268,
      "ref": "C",
      "alt": "T",
      "grch38Coord": "chr2:166007268:C>T",
      "rsid": "",
      "clinvarVariationId": "2113881",
      "clinicalSignificance": "Uncertain significance (Splicing 20N)",
      "reviewStars": 2,
      "reviewStatus": "criteria provided, multiple submitters, no conflicts",
      "isMosaic": false,
      "vafRange": "~50% de novo deep-intronic (missed on standard WES)",
      "sqtlFlag": true,
      "qtlNes": 0.59,
      "qtlSignal": "sQTL Poison-Exon 20N aberrant retention -> NMD haploinsufficiency",
      "clinicalNote": "Deep-intronic poison-exon 20N splice-disrupting locus (chr2:166007230–166007293; adjacent to pathogenic Carvill 2018 c.4002+2451G>C rs869312684). Promotes fetal-like retention of premature-stop exon 20N and NMD knockdown of NaV1.1; actionable target for ASO splice-blocking therapy.",
      "allowLiveSignificanceOverwrite": false,
      "clinvarRawClassification": "Uncertain significance"
    }
  ],
  "references": [
    {
      "pmid": "32913098",
      "citation": "GTEx Consortium. The GTEx Consortium atlas of genetic regulatory effects across human tissues. Science. 2020;369(6509):1318-1330.",
      "resource": "GTEx v8 (13 Brain Regions, TPM, cis-eQTL & cis-sQTL)",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32913098/"
    },
    {
      "pmid": "22031440",
      "citation": "Kang HJ, Kawasawa YI, Cheng F, et al. Spatio-temporal transcriptome of the human brain. Nature. 2011;478(7370):483-489.",
      "resource": "BrainSpan Atlas (9 Prenatal-to-Adult Developmental Epochs)",
      "url": "https://pubmed.ncbi.nlm.nih.gov/22031440/"
    },
    {
      "pmid": "32139519",
      "citation": "Sjöstedt E, Zhong W, Fagerberg L, et al. An atlas of the protein-coding genes in the human, pig, and mouse brain. Science. 2020;367(6482):eaay5947.",
      "resource": "Human Protein Atlas (HPA) Brain Protein & CNS Cell Specificity",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32139519/"
    },
    {
      "pmid": "32461654",
      "citation": "Karczewski KJ, Francioli LC, Tiao G, et al. The mutational constraint spectrum quantified from variation in 141,456 humans. Nature. 2020;581(7809):434-443.",
      "resource": "gnomAD v2 Mutational Constraint Framework (pLI, LOEUF, missense Z)",
      "url": "https://pubmed.ncbi.nlm.nih.gov/32461654/"
    },
    {
      "pmid": "38057664",
      "citation": "Chen S, Francioli LC, Goodrich JK, et al. A genomic mutational constraint map using variation in 76,156 human genomes. Nature. 2024;625(7993):92-100.",
      "resource": "gnomAD v4 Genomes Constraint Calibration",
      "url": "https://pubmed.ncbi.nlm.nih.gov/38057664/"
    },
    {
      "pmid": "31444548",
      "citation": "Baldassari S, Ribierre T, Marsan E, et al. Dissecting the genetic basis of focal cortical dysplasia: a large cohort study. Acta Neuropathol. 2019;138(6):885-900.",
      "resource": "Brain-Mosaic FCD II / MOGHE / GATOR1 Benchmark Cohort",
      "url": "https://pubmed.ncbi.nlm.nih.gov/31444548/"
    }
  ]
};
