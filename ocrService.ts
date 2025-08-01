import { createWorker } from 'tesseract.js';
import { ProcessingState } from '../types';

export class OCRService {
  private worker: Tesseract.Worker | null = null;

  async initializeWorker(languageCode: string): Promise<void> {
    if (this.worker) {
      await this.worker.terminate();
    }
    
    this.worker = await createWorker(languageCode);
  }

  async extractText(
    imageFile: File, 
    languageCode: string,
    onProgress?: (progress: ProcessingState) => void
  ): Promise<string> {
    try {
      if (!this.worker) {
        await this.initializeWorker(languageCode);
      }

      onProgress?.({
        isProcessing: true,
        progress: 10,
        status: 'Initializing OCR...'
      });

      if (!this.worker) {
        throw new Error('Failed to initialize OCR worker');
      }

      onProgress?.({
        isProcessing: true,
        progress: 30,
        status: 'Processing image...'
      });

      const { data: { text } } = await this.worker.recognize(imageFile, {
        logger: (m) => {
          if (m.status === 'recognizing text') {
            const progress = Math.round(30 + (m.progress * 60));
            onProgress?.({
              isProcessing: true,
              progress,
              status: 'Extracting text...'
            });
          }
        }
      });

      onProgress?.({
        isProcessing: true,
        progress: 100,
        status: 'Text extraction complete!'
      });

      return text.trim();
    } catch (error) {
      throw new Error(`OCR failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  async terminate(): Promise<void> {
    if (this.worker) {
      await this.worker.terminate();
      this.worker = null;
    }
  }
}