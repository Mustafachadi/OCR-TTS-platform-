import React, { useState, useCallback } from 'react';
import { Brain, Sparkles } from 'lucide-react';
import ImageUpload from './components/ImageUpload';
import LanguageSelector from './components/LanguageSelector';
import ModeToggle from './components/ModeToggle';
import ProcessingProgress from './components/ProcessingProgress';
import TextDisplay from './components/TextDisplay';
import AudioPlayer from './components/AudioPlayer';
import { OCRService } from './utils/ocrService';
import { AppState, ProcessingState } from './types';
import { SUPPORTED_LANGUAGES } from './constants/languages';

function App() {
  const [state, setState] = useState<AppState>({
    selectedLanguage: SUPPORTED_LANGUAGES[0],
    mode: 'ocr',
    uploadedImage: null,
    extractedText: '',
    audioUrl: null,
    processing: {
      isProcessing: false,
      progress: 0,
      status: ''
    }
  });

  const [ocrService] = useState(() => new OCRService());

  const handleImageUpload = useCallback((file: File) => {
    setState(prev => ({
      ...prev,
      uploadedImage: file,
      extractedText: '',
      processing: { isProcessing: false, progress: 0, status: '' }
    }));
  }, []);

  const handleClearImage = useCallback(() => {
    setState(prev => ({
      ...prev,
      uploadedImage: null,
      extractedText: '',
      processing: { isProcessing: false, progress: 0, status: '' }
    }));
  }, []);

  const handleLanguageChange = useCallback((language: typeof SUPPORTED_LANGUAGES[0]) => {
    setState(prev => ({
      ...prev,
      selectedLanguage: language,
      extractedText: '',
      processing: { isProcessing: false, progress: 0, status: '' }
    }));
  }, []);

  const handleModeChange = useCallback((mode: 'ocr' | 'tts') => {
    setState(prev => ({ ...prev, mode }));
  }, []);

  const handleProcessImage = useCallback(async () => {
    if (!state.uploadedImage) return;

    const updateProgress = (progress: ProcessingState) => {
      setState(prev => ({ ...prev, processing: progress }));
    };

    try {
      updateProgress({
        isProcessing: true,
        progress: 0,
        status: 'Starting OCR process...'
      });

      const text = await ocrService.extractText(
        state.uploadedImage,
        state.selectedLanguage.tesseractCode,
        updateProgress
      );

      setState(prev => ({
        ...prev,
        extractedText: text,
        processing: { isProcessing: false, progress: 100, status: 'Complete!' }
      }));

      // Clear progress after a delay
      setTimeout(() => {
        setState(prev => ({
          ...prev,
          processing: { isProcessing: false, progress: 0, status: '' }
        }));
      }, 2000);

    } catch (error) {
      console.error('OCR Error:', error);
      setState(prev => ({
        ...prev,
        processing: {
          isProcessing: false,
          progress: 0,
          status: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`
        }
      }));
    }
  }, [state.uploadedImage, state.selectedLanguage, ocrService]);

  React.useEffect(() => {
    return () => {
      ocrService.terminate();
    };
  }, [ocrService]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white bg-opacity-80 backdrop-blur-md shadow-sm border-b border-white border-opacity-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl">
              <Brain className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">OCR & TTS Studio</h1>
              <p className="text-sm text-gray-600">Extract text and convert to speech</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Configuration Section */}
          <div className="bg-white bg-opacity-70 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white border-opacity-20">
            <div className="flex items-center space-x-2 mb-6">
              <Sparkles className="h-5 w-5 text-purple-500" />
              <h2 className="text-xl font-semibold text-gray-800">Configuration</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <LanguageSelector
                selectedLanguage={state.selectedLanguage}
                onLanguageChange={handleLanguageChange}
              />
              <ModeToggle
                mode={state.mode}
                onModeChange={handleModeChange}
              />
            </div>
          </div>

          {/* Image Upload Section */}
          <div className="bg-white bg-opacity-70 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white border-opacity-20">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Upload Image</h2>
            <ImageUpload
              onImageUpload={handleImageUpload}
              uploadedImage={state.uploadedImage}
              onClearImage={handleClearImage}
            />
            
            {state.uploadedImage && (
              <div className="mt-6">
                <button
                  onClick={handleProcessImage}
                  disabled={state.processing.isProcessing}
                  className="w-full py-4 px-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                >
                  {state.processing.isProcessing ? 'Processing...' : 'Extract Text'}
                </button>
              </div>
            )}
          </div>

          {/* Processing Progress */}
          {(state.processing.isProcessing || state.processing.progress > 0) && (
            <ProcessingProgress processing={state.processing} />
          )}

          {/* Results Section */}
          {state.extractedText && (
            <div className="space-y-6">
              {/* Text Display */}
              <div className="bg-white bg-opacity-70 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-white border-opacity-20">
                <TextDisplay
                  text={state.extractedText}
                  language={state.selectedLanguage}
                />
              </div>

              {/* Audio Player for TTS Mode */}
              {state.mode === 'tts' && (
                <AudioPlayer
                  text={state.extractedText}
                  languageCode={state.selectedLanguage.code}
                />
              )}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-white bg-opacity-80 backdrop-blur-md border-t border-white border-opacity-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-gray-600">
            <p>Powered by Tesseract.js and Web Speech API</p>
            <p className="mt-1">Supports multiple languages with RTL text rendering</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;