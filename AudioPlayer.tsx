import React, { useState } from 'react';
import { Play, Pause, Square, Volume2 } from 'lucide-react';
import { TextToSpeechService } from '../utils/textToSpeech';

interface AudioPlayerProps {
  text: string;
  languageCode: string;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ text, languageCode }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [ttsService] = useState(() => new TextToSpeechService());

  const handlePlay = async () => {
    try {
      if (ttsService.isSpeaking()) {
        ttsService.stop();
        setIsPlaying(false);
        return;
      }

      setIsPlaying(true);
      await ttsService.speak(text, languageCode);
      setIsPlaying(false);
    } catch (error) {
      console.error('TTS Error:', error);
      setIsPlaying(false);
    }
  };

  const handleStop = () => {
    ttsService.stop();
    setIsPlaying(false);
  };

  if (!text.trim()) {
    return null;
  }

  return (
    <div className="w-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-6 text-white">
      <div className="flex items-center space-x-3 mb-4">
        <Volume2 className="h-6 w-6" />
        <h3 className="text-lg font-semibold">Text to Speech</h3>
      </div>
      
      <div className="flex items-center space-x-3">
        <button
          onClick={handlePlay}
          className="flex items-center space-x-2 px-6 py-3 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-all duration-200 backdrop-blur-sm"
        >
          {isPlaying ? (
            <>
              <Pause className="h-5 w-5" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play className="h-5 w-5" />
              <span>Play Audio</span>
            </>
          )}
        </button>
        
        {isPlaying && (
          <button
            onClick={handleStop}
            className="flex items-center space-x-2 px-4 py-3 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-all duration-200"
          >
            <Square className="h-4 w-4" />
            <span>Stop</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default AudioPlayer;