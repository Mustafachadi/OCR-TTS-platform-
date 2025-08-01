import React from 'react';
import { Copy, Check } from 'lucide-react';
import { Language } from '../types';

interface TextDisplayProps {
  text: string;
  language: Language;
}

const TextDisplay: React.FC<TextDisplayProps> = ({ text, language }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy text:', error);
    }
  };

  if (!text) {
    return null;
  }

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-3">
        <label className="text-sm font-medium text-gray-700">
          Extracted Text
        </label>
        <button
          onClick={handleCopy}
          className="flex items-center space-x-1 px-3 py-1 text-sm text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      
      <div
        className={`w-full p-4 border border-gray-300 rounded-xl bg-white shadow-sm min-h-32 ${
          language.direction === 'rtl' ? 'text-right' : 'text-left'
        }`}
        dir={language.direction}
      >
        <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
          {text}
        </p>
      </div>
    </div>
  );
};

export default TextDisplay;