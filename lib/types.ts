export interface FarmInfo {
  location: string
  acreage: string
  rowDistance: string
  plantDistance: string
  plantationDate: string
  harvestStatus: string
  notes: string
}

export interface ImageAnalysis {
  imageUrl: string | null
  analysis: {
    title: string
    fields: Record<string, string>
    comment: string
  } | null
}

export interface FormData {
  farmInfo: FarmInfo
  closeUpPhoto: ImageAnalysis
  leafPhoto: ImageAnalysis
  wholeBunchPhoto: ImageAnalysis
  fullViewPhoto: ImageAnalysis
}

export const initialFormData: FormData = {
  farmInfo: {
    location: '',
    acreage: '',
    rowDistance: '',
    plantDistance: '',
    plantationDate: '',
    harvestStatus: '',
    notes: '',
  },
  closeUpPhoto: { imageUrl: null, analysis: null },
  leafPhoto: { imageUrl: null, analysis: null },
  wholeBunchPhoto: { imageUrl: null, analysis: null },
  fullViewPhoto: { imageUrl: null, analysis: null },
}

// Dummy AI responses for placeholder
export const dummyAnalysis = {
  closeUp: {
    title: 'Close-up Analysis',
    fields: {
      Shape: 'Semi-Round',
      'Surface Condition': 'Clean',
    },
    comment: 'The banana fingers show good curvature with minimal surface defects. Color distribution appears uniform across visible sections.',
  },
  leaf: {
    title: 'Leaf Health Analysis',
    fields: {
      'Leaf Condition': 'Green',
    },
    comment: 'Healthy leaf structure indicates good plant nutrition and adequate water supply.',
  },
  wholeBunch: {
    title: 'Bunch Structure Analysis',
    fields: {
      'Overall Quality Score': '85/100',
      'Density / Compactness': 'High',
    },
    comment: 'Well-formed bunch with consistent finger spacing. Good structural integrity observed.',
  },
  fullView: {
    title: 'Final Quality Assessment',
    fields: {
      'Overall Grade': 'A',
    },
    comment: 'This banana bunch meets premium quality standards. The fruit displays excellent uniformity, proper maturation stage, and minimal post-harvest handling damage. Recommended for immediate procurement.',
  },
}
