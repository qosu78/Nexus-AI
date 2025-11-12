
import React from 'react';
// These globals are defined in index.html from CDN
declare var ReactMarkdown: any;

import { ChatMessage as ChatMessageType, Role } from '../types';
import { SourceList } from './SourceList';

interface ChatMessageProps {
  message: ChatMessageType;
}

const UserIcon = () => (
    <div className="w-8 h-8 rounded-full bg-indigo-500 flex-shrink-0 flex items-center justify-center font-bold">
      U
    </div>
);

const AiIcon = () => (
    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex-shrink-0 flex items-center justify-center">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-white">
        <path d="M10 3.5a1.5 1.5 0 0 1 3 0V5a1.5 1.5 0 0 1-3 0V3.5ZM10 5.5a1.5 1.5 0 0 0-3 0V7a1.5 1.5 0 0 0 3 0V5.5ZM10 13a1.5 1.5 0 0 1 3 0v1.5a1.5 1.5 0 0 1-3 0V13Zm-1.5-1.5a1.5 1.5 0 0 0 0 3V13A1.5 1.5 0 0 0 8.5 11.5ZM5.5 10a1.5 1.5 0 0 1 0-3H7a1.5 1.5 0 0 1 0 3H5.5Zm7.5 1.5a1.5 1.5 0 0 0-3 0V13a1.5 1.5 0 0 0 3 0v-1.5ZM10 8.5a1.5 1.5 0 0 1-3 0V7a1.5 1.5 0 0 1 3 0v1.5ZM11.5 10a1.5 1.5 0 0 0 0-3H13a1.5 1.5 0 0 0 0 3h-1.5Z" />
        <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0 2a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" clipRule="evenodd" />
      </svg>
    </div>
);

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === Role.USER;
  
  // UMD builds loaded from a CDN often place the actual export on a `default` property.
  const remarkGfmModule = (window as any).remarkGfm;
  const remarkGfmPlugin = remarkGfmModule?.default || remarkGfmModule;
  const MarkdownComponent = ReactMarkdown?.default || ReactMarkdown;

  const markdownProps = {
    className: "prose prose-invert prose-sm md:prose-base max-w-none prose-p:text-white/90 prose-headings:text-white prose-strong:text-white prose-a:text-cyan-400 prose-blockquote:text-gray-300 prose-code:text-pink-400",
    children: message.text,
    remarkPlugins: remarkGfmPlugin ? [remarkGfmPlugin] : [],
  };
  return (
    <div className={`flex items-start space-x-4 py-6 animate-fade-in ${isUser ? '' : 'bg-white/5'}`}>
      <div className="w-8">{isUser ? <UserIcon /> : <AiIcon />}</div>
      <div className="flex-1 overflow-hidden">
        {/* Render the markdown component only if it's a valid function */}
        {typeof MarkdownComponent === 'function' ? (
          <MarkdownComponent {...markdownProps} />
        ) : (
          // Fallback for when the component is not ready
          <div className={markdownProps.className}><p>{message.text}</p></div>
        )}
        {!isUser && message.sources && <SourceList sources={message.sources} />}
      </div>
    </div>
  );
};
