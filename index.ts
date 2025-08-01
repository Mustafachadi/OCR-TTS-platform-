export interface Language {
  code: string;
  name: string;
  direction: 'ltr' | 'rtl';
  tesseractCode: string;
}

export interface ProcessingState {
  isProcessing: boolean;
  progress: number;
  status: string;
}

export interface AppState {
  selectedLanguage: Language;
  mode: 'ocr' | 'tts';
  uploadedImage: File | null;
  extractedText: string;
  audioUrl: string | null;
  processing: ProcessingState;
}