import React from 'react';
import { Loader2, CheckCircle } from 'lucide-react';
import { ProcessingState } from '../types';

interface ProcessingProgressProps {
  processing: ProcessingState;
}

const ProcessingProgress: React.FC<ProcessingProgressProps> = ({ processing }) => {
  if (!processing.isProcessing && processing.progress === 0) {
    return null;
  }

  return (
    <div className="w-full bg-white rounded-xl p-6 shadow-lg border">
      <div className="flex items-center space-x-3 mb-4">
        {processing.progress < 100 ? (
          <Loader2 className="h-5 w-5 text-blue-500 animate-spin" />
        ) : (
          <CheckCircle className="h-5 w-5 text-green-500" />
        )}
        <span className="font-medium text-gray-700">{processing.status}</span>
      </div>
      
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${
            processing.progress < 100 
              ? 'bg-gradient-to-r from-blue-500 to-purple-600' 
              : 'bg-green-500'
          }`}
          style={{ width: `${processing.progress}%` }}
        />
      </div>
      
      <div className="text-right mt-2">
        <span className="text-sm text-gray-500">{processing.progress}%</span>
      </div>
    </div>
  );
};

export default ProcessingProgress;