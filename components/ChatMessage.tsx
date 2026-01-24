
import React, { useState } from 'react';
declare var ReactMarkdown: any;

import { ChatMessage as ChatMessageType, Role, ModelType } from '../types';
import { SourceList } from './SourceList';

interface ChatMessageProps {
  message: ChatMessageType;
}

const UserIcon = () => (
    <div className="w-8 h-8 rounded-full bg-gray-700 border border-gray-600 flex-shrink-0 flex items-center justify-center font-bold text-[10px] text-gray-300 shadow-lg">
      USER
    </div>
);

const AiIcon = ({ modelType }: { modelType?: ModelType }) => {
    const isGrand = modelType === ModelType.NEXUS_GRAND;
    const isPro = modelType === ModelType.NEXUS_PRO;
    
    let bgClass = "bg-gradient-to-br from-cyan-400 to-blue-600";
    if (isGrand) bgClass = "bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600";
    else if (isPro) bgClass = "bg-gradient-to-br from-cyan-500 to-emerald-600";

    return (
        <div className={`w-8 h-8 rounded-full ${bgClass} flex-shrink-0 flex items-center justify-center shadow-lg relative`}>
            {isGrand && <div className="absolute inset-0 rounded-full animate-ping bg-indigo-400/20"></div>}
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white">
                <path d="M16.5 6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v7.5a3 3 0 0 0 3 3v-7.5a1.5 1.5 0 0 1 1.5-1.5H15A1.5 1.5 0 0 1 16.5 6Z" />
                <path d="M18 7.5a3 3 0 0 1 3 3V18a3 3 0 0 1-3 3h-7.5a3 3 0 0 1-3-3v-7.5a3 3 0 0 1 3-3H18Z" />
            </svg>
        </div>
    );
};

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === Role.USER;
  const isAiThinking = !isUser && message.text.length === 0;
  const [copied, setCopied] = useState(false);
  
  const remarkGfmModule = (window as any).remarkGfm;
  const remarkGfmPlugin = remarkGfmModule?.default || remarkGfmModule;
  const MarkdownComponent = ReactMarkdown?.default || ReactMarkdown;

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getThinkingText = () => {
      if (message.modelType === ModelType.NEXUS_GRAND) return "Grand Intelligence Extraction in progress...";
      if (message.modelType === ModelType.NEXUS_PRO) return "Deep Web Researching...";
      return "Quick Scraping...";
  };

  const getThinkingColor = () => {
    if (message.modelType === ModelType.NEXUS_GRAND) return "text-indigo-400";
    if (message.modelType === ModelType.NEXUS_PRO) return "text-cyan-400";
    return "text-gray-400";
  };

  return (
    <div className={`flex items-start space-x-4 py-8 px-4 border-b border-gray-800/50 transition-colors ${isUser ? '' : 'bg-white/[0.02]'}`}>
      <div className="mt-1">{isUser ? <UserIcon /> : <AiIcon modelType={message.modelType} />}</div>
      <div className="flex-1 overflow-hidden">
        <div className="relative group min-h-[1.5rem]">
            {isAiThinking ? (
                <div className={`flex items-center space-x-3 ${getThinkingColor()}`}>
                    <div className="flex space-x-1.5">
                        <div className={`w-2 h-2 rounded-full animate-bounce [animation-duration:1s] ${message.modelType === ModelType.NEXUS_GRAND ? 'bg-indigo-500' : 'bg-cyan-500'}`}></div>
                        <div className={`w-2 h-2 rounded-full animate-bounce [animation-delay:-0.2s] [animation-duration:1s] ${message.modelType === ModelType.NEXUS_GRAND ? 'bg-purple-500' : 'bg-cyan-500'}`}></div>
                        <div className={`w-2 h-2 rounded-full animate-bounce [animation-delay:-0.4s] [animation-duration:1s] ${message.modelType === ModelType.NEXUS_GRAND ? 'bg-pink-500' : 'bg-cyan-500'}`}></div>
                    </div>
                    <span className="text-xs font-bold tracking-widest uppercase animate-pulse">{getThinkingText()}</span>
                </div>
            ) : (
              <div className="prose prose-invert prose-sm md:prose-base prose-cyan max-w-none">
                 {typeof MarkdownComponent === 'function' ? (
                   <MarkdownComponent 
                     children={message.text}
                     remarkPlugins={remarkGfmPlugin ? [remarkGfmPlugin] : []}
                   />
                 ) : (
                   <p className="whitespace-pre-wrap">{message.text}</p>
                 )}
              </div>
            )}
            {!isUser && message.text.length > 0 && (
                <button
                    onClick={handleCopy}
                    className="absolute -top-10 right-0 p-2 bg-gray-800 border border-gray-700 rounded-xl opacity-0 group-hover:opacity-100 transition-all hover:bg-gray-700 hover:scale-110 shadow-xl"
                    title="Copy response"
                >
                    {copied ? (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-green-400"><path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" /></svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 text-gray-400"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m9.375 2.25c.621 0 1.125.504 1.125 1.125v3.375c0 .621-.504 1.125-1.125 1.125h-1.5a1.125 1.125 0 0 1-1.125-1.125v-3.375c0-.621.504-1.125 1.125-1.125h1.5Z" /></svg>
                    )}
                </button>
            )}
        </div>
        {!isUser && message.sources && message.sources.length > 0 && <SourceList sources={message.sources} />}
      </div>
    </div>
  );
};
