
import React, { useState } from 'react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  isPro: boolean;
  isDeepSearch: boolean;
  onDeepSearchChange: (enabled: boolean) => void;
}

const SendIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M3.478 2.404a.75.75 0 0 0-.926.941l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.404Z" />
    </svg>
);

const DeepSearchToggle: React.FC<Pick<ChatInputProps, 'isPro' | 'isDeepSearch' | 'onDeepSearchChange'>> = ({ isPro, isDeepSearch, onDeepSearchChange }) => (
  <div className="relative group flex items-center justify-center">
    <label htmlFor="deep-search-toggle" className={`flex items-center cursor-pointer ${!isPro ? 'cursor-not-allowed' : ''}`}>
      <div className="relative">
        <input
          type="checkbox"
          id="deep-search-toggle"
          className="sr-only"
          checked={isPro && isDeepSearch}
          onChange={(e) => isPro && onDeepSearchChange(e.target.checked)}
          disabled={!isPro}
        />
        <div className={`block w-12 h-6 rounded-full transition-colors ${isPro && isDeepSearch ? 'bg-cyan-500' : 'bg-gray-600'}`}></div>
        <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${isPro && isDeepSearch ? 'translate-x-6' : ''}`}></div>
      </div>
      <div className="ml-3 text-sm font-medium text-gray-300">
        Deep Search
      </div>
    </label>
    {!isPro && (
      <div className="absolute bottom-full mb-2 w-max px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Upgrade to Nexus Pro to enable
      </div>
    )}
  </div>
);

export const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, isLoading, isPro, isDeepSearch, onDeepSearchChange }) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      onSendMessage(message);
      setMessage('');
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex items-center space-x-3">
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={isLoading ? "Nexus is thinking..." : "Ask anything..."}
          disabled={isLoading}
          className="flex-grow bg-gray-700/50 text-white placeholder-gray-400 rounded-full py-3 px-5 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow duration-300 disabled:opacity-50"
          aria-label="Chat input"
        />
        <button
          type="submit"
          disabled={isLoading}
          className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-full p-3 hover:opacity-90 transition-opacity duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Send message"
        >
          <SendIcon />
        </button>
      </form>
      <div className="mt-3 flex justify-center">
        <DeepSearchToggle isPro={isPro} isDeepSearch={isDeepSearch} onDeepSearchChange={onDeepSearchChange} />
      </div>
    </div>
  );
};
