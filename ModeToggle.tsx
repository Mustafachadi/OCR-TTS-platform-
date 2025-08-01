import React from 'react';
import { FileText, Volume2 } from 'lucide-react';

interface ModeToggleProps {
  mode: 'ocr' | 'tts';
  onModeChange: (mode: 'ocr' | 'tts') => void;
}

const ModeToggle: React.FC<ModeToggleProps> = ({ mode, onModeChange }) => {
  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Processing Mode
      </label>
      
      <div className="flex bg-gray-100 rounded-xl p-1">
        <button
          onClick={() => onModeChange('ocr')}
          className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg transition-all duration-200 ${
            mode === 'ocr'
              ? 'bg-white shadow-md text-blue-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          <FileText className="h-5 w-5 mr-2" />
          <span className="font-medium">Extract Text</span>
        </button>
        
        <button
          onClick={() => onModeChange('tts')}
          className={`flex-1 flex items-center justify-center py-3 px-4 rounded-lg transition-all duration-200 ${
            mode === 'tts'
              ? 'bg-white shadow-md text-purple-600'
              : 'text-gray-600 hover:text-gray-800'
          }`}
        >
          <Volume2 className="h-5 w-5 mr-2" />
          <span className="font-medium">Text to Speech</span>
        </button>
      </div>
    </div>
  );
};

export default ModeToggle;