
import React from 'react';
import { ModelType, UserTier } from '../types';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  userTier: UserTier;
  isRecording: boolean;
  onToggleRecording: () => void;
  selectedModel: ModelType;
  onModelChange: (model: ModelType) => void;
  onShowUpgrade: () => void;
  inputText: string;
  onInputChange: (value: string) => void;
}

const SendIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
    </svg>
);

const MicIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
    <path d="M8.25 4.5a3.75 3.75 0 1 1 7.5 0v8.25a3.75 3.75 0 1 1-7.5 0V4.5Z" />
    <path d="M6 10.5a.75.75 0 0 1 .75.75v1.5a4.5 4.5 0 0 0 4.5 4.5h.75a4.5 4.5 0 0 0 4.5-4.5v-1.5a.75.75 0 0 1 1.5 0v1.5a6 6 0 0 1-6 6h-.75a6 6 0 0 1-6-6v-1.5A.75.75 0 0 1 6 10.5Z" />
  </svg>
);

const LockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-2.5 h-2.5 ml-1">
        <path fillRule="evenodd" d="M10 1a4.5 4.5 0 0 0-4.5 4.5V9H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-.5V5.5A4.5 4.5 0 0 0 10 1Zm3 8V5.5a3 3 0 1 0-6 0V9h6Z" clipRule="evenodd" />
    </svg>
);

const StopCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 animate-pulse-fast text-red-500">
      <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-1.72 6.97a.75.75 0 0 0-1.06 1.06L10.94 12l-1.72 1.72a.75.75 0 1 0 1.06 1.06L12 13.06l1.72 1.72a.75.75 0 1 0 1.06-1.06L13.06 12l1.72-1.72a.75.75 0 1 0-1.06-1.06L12 10.94l-1.72-1.72Z" clipRule="evenodd" />
    </svg>
);

const ModelToggle: React.FC<Pick<ChatInputProps, 'selectedModel' | 'onModelChange' | 'userTier' | 'onShowUpgrade'>> = ({ selectedModel, onModelChange, userTier, onShowUpgrade }) => {
    const handleSelect = (model: ModelType) => {
        if (model === ModelType.NEXUS_PRO && userTier === UserTier.FREE) {
            onShowUpgrade();
            return;
        }
        if (model === ModelType.NEXUS_GRAND && (userTier === UserTier.FREE || userTier === UserTier.PRO)) {
            onShowUpgrade();
            return;
        }
        onModelChange(model);
    };

    return (
        <div className="flex items-center p-1.5 rounded-full bg-gray-800/80 border border-gray-700 backdrop-blur-sm shadow-xl">
            <button 
                onClick={() => handleSelect(ModelType.NEXUS)} 
                className={`px-4 py-1.5 text-[10px] font-black rounded-full transition-all duration-300 uppercase tracking-widest ${selectedModel === ModelType.NEXUS ? 'bg-gray-700 text-white' : 'text-gray-500 hover:text-gray-300'}`}
            >
                Nexus
            </button>
            <button 
                onClick={() => handleSelect(ModelType.NEXUS_PRO)} 
                className={`flex items-center px-4 py-1.5 text-[10px] font-black rounded-full transition-all duration-300 uppercase tracking-widest ${selectedModel === ModelType.NEXUS_PRO ? 'bg-cyan-600 text-white' : 'text-gray-500 hover:text-cyan-400'}`}
            >
                Pro
                {userTier === UserTier.FREE && <LockIcon />}
            </button>
            <button 
                onClick={() => handleSelect(ModelType.NEXUS_GRAND)} 
                className={`relative flex items-center px-4 py-1.5 text-[10px] font-black rounded-full transition-all duration-300 uppercase tracking-widest ${selectedModel === ModelType.NEXUS_GRAND ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white' : 'text-gray-500 hover:text-indigo-400'}`}
            >
                Grand
                {(userTier === UserTier.FREE || userTier === UserTier.PRO) && <LockIcon />}
                {selectedModel === ModelType.NEXUS_GRAND && (
                    <span className="absolute -top-1 -right-1 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                    </span>
                )}
            </button>
        </div>
    );
};

export const ChatInput: React.FC<ChatInputProps> = (props) => {
  const { onSendMessage, isLoading, inputText, onInputChange, onToggleRecording, isRecording } = props;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputText.trim() && !isLoading) {
      onSendMessage(inputText);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-4 flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0">
          <ModelToggle 
            selectedModel={props.selectedModel} 
            onModelChange={props.onModelChange} 
            userTier={props.userTier} 
            onShowUpgrade={props.onShowUpgrade}
          />
      </div>
      <form onSubmit={handleSubmit} className="flex items-center space-x-3 bg-gray-800/40 p-1.5 rounded-full border border-gray-700/50 shadow-2xl backdrop-blur-lg focus-within:border-indigo-500/50 transition-all">
        <input
          type="text"
          value={inputText}
          onChange={(e) => onInputChange(e.target.value)}
          placeholder={isLoading ? "Nexus is synthesizing intelligence..." : isRecording ? "Listening..." : "What intelligence should I scrape?"}
          disabled={isLoading}
          className="flex-grow bg-transparent text-white placeholder-gray-500 text-sm py-3 px-6 focus:outline-none disabled:opacity-50"
          aria-label="Chat input"
        />
        <div className="flex items-center space-x-1 pr-1.5">
            <button
                type="button"
                onClick={onToggleRecording}
                disabled={isLoading}
                className="text-gray-400 rounded-full p-2.5 hover:bg-gray-700/50 hover:text-white transition-all duration-200 disabled:opacity-50"
                aria-label={isRecording ? "Stop recording" : "Start recording"}
            >
                {isRecording ? <StopCircleIcon /> : <MicIcon />}
            </button>
            <button
              type="submit"
              disabled={isLoading || !inputText.trim()}
              className="bg-gradient-to-r from-indigo-600 to-blue-700 text-white rounded-full p-3 shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-30 disabled:grayscale disabled:scale-100"
              aria-label="Send message"
            >
              <SendIcon />
            </button>
        </div>
      </form>
    </div>
  );
};
