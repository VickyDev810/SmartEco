'use client';

import { useState } from 'react';
import { Mic, MicOff, Volume2, Keyboard } from 'lucide-react';

interface VoiceButtonProps {
  onVoiceInput: (transcript: string) => void;
  onSpeakResponse: (text: string) => void;
  isListening: boolean;
  isSpeaking: boolean;
  disabled?: boolean;
  onManualInput?: (text: string) => void;
}

export default function VoiceButton({ 
  onVoiceInput, 
  onSpeakResponse, 
  isListening, 
  isSpeaking, 
  disabled = false,
  onManualInput
}: VoiceButtonProps) {
  const [isPressed, setIsPressed] = useState(false);
  const [showTextInput, setShowTextInput] = useState(false);
  const [textInput, setTextInput] = useState('');

  const handleMouseDown = () => {
    if (disabled) return;
    setIsPressed(true);
    onVoiceInput('start_listening');
  };

  const handleMouseUp = () => {
    if (disabled) return;
    setIsPressed(false);
    onVoiceInput('stop_listening');
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (textInput.trim() && onManualInput) {
      onManualInput(textInput.trim());
      setTextInput('');
      setShowTextInput(false);
    }
  };

  const getButtonState = () => {
    if (isSpeaking) return { icon: Volume2, color: 'bg-mandi-blue', text: 'AI बोल रहा है...' };
    if (isListening) return { icon: MicOff, color: 'bg-red-500', text: 'सुन रहा हूं...' };
    if (isPressed) return { icon: Mic, color: 'bg-mandi-yellow', text: 'छोड़ें...' };
    return { icon: Mic, color: 'bg-mandi-green', text: 'बोलने के लिए दबाएं' };
  };

  const { icon: Icon, color, text } = getButtonState();

  return (
    <div className="flex flex-col items-center space-y-4">
      {/* Voice Button */}
      <button
        className={`${color} text-white rounded-full p-6 shadow-soft-lg hover:shadow-soft transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed`}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onTouchStart={handleMouseDown}
        onTouchEnd={handleMouseUp}
        disabled={disabled || isSpeaking}
        title="Press and hold to speak"
      >
        <Icon size={32} className={isListening ? 'animate-pulse' : ''} />
      </button>
      
      <div className="text-center">
        <p className="text-sm font-medium text-neutral-700">{text}</p>
        {isListening && (
          <div className="flex justify-center mt-2">
            <div className="flex space-x-1">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 bg-red-500 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Text Input Toggle */}
      {onManualInput && (
        <div className="w-full max-w-md">
          {!showTextInput ? (
            <button
              onClick={() => setShowTextInput(true)}
              className="w-full flex items-center justify-center space-x-2 px-4 py-2 glass rounded-xl border border-neutral-200 hover:border-mandi-green/40 transition-all duration-300 text-neutral-700"
              disabled={disabled || isSpeaking}
            >
              <Keyboard size={18} />
              <span className="text-sm">Type instead</span>
            </button>
          ) : (
            <form onSubmit={handleTextSubmit} className="space-y-2">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Type your response here..."
                className="input-glass w-full text-sm"
                autoFocus
                disabled={disabled || isSpeaking}
              />
              <div className="flex space-x-2">
                <button
                  type="submit"
                  className="flex-1 btn-success py-2 text-sm"
                  disabled={!textInput.trim() || disabled || isSpeaking}
                >
                  Send
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowTextInput(false);
                    setTextInput('');
                  }}
                  className="flex-1 btn-secondary py-2 text-sm"
                  disabled={disabled || isSpeaking}
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}