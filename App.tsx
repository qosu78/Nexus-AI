import React, { useState, useRef, useEffect } from 'react';
import { ChatInput } from './components/ChatInput';
import { ChatMessage } from './components/ChatMessage';
import { UpgradeModal } from './components/UpgradeModal';
import { runQuery } from './services/geminiService';
import { ChatMessage as ChatMessageType, Role } from './types';

const INITIAL_MESSAGE: ChatMessageType = {
    id: 'initial',
    role: Role.AI,
    text: "Hello! I'm Nexus, your powerful AI research assistant. I can perform deep searches across the web to find the most detailed answers to your questions. What would you like to know?"
};

const ProBadge = () => (
    <span className="ml-2 bg-gradient-to-r from-cyan-400 to-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">
        PRO
    </span>
);

const App: React.FC = () => {
    const [chatHistory, setChatHistory] = useState<ChatMessageType[]>([INITIAL_MESSAGE]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isPro, setIsPro] = useState(false);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [isDeepSearch, setIsDeepSearch] = useState(false);
    const chatEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [chatHistory]);

    const handleSendMessage = async (message: string) => {
        setIsLoading(true);
        setError(null);

        const userMessage: ChatMessageType = {
            id: Date.now().toString(),
            role: Role.USER,
            text: message
        };
        setChatHistory(prev => [...prev, userMessage]);

        try {
            const { text, sources } = await runQuery(message, isPro && isDeepSearch);
            const aiMessage: ChatMessageType = {
                id: (Date.now() + 1).toString(),
                role: Role.AI,
                text,
                sources
            };
            setChatHistory(prev => [...prev, aiMessage]);
        } catch (e) {
            const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
            setError(errorMessage);
            const aiErrorMessage: ChatMessageType = {
                id: (Date.now() + 1).toString(),
                role: Role.AI,
                text: `I'm sorry, I encountered an error: ${errorMessage}`
            };
            setChatHistory(prev => [...prev, aiErrorMessage]);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleUpgrade = () => {
        setIsPro(true);
        setIsDeepSearch(true); // Automatically enable deep search on upgrade
        setShowUpgradeModal(false);
    };

    return (
        <div className="flex flex-col h-screen bg-gray-900 text-white font-sans">
            <header className="p-4 border-b border-gray-700 shadow-lg flex justify-between items-center">
                <div className="flex-1"></div>
                <div className="flex-1 text-center">
                    <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text flex items-center justify-center">
                        Deep Search AI Chat {isPro && <ProBadge />}
                    </h1>
                    <p className="text-sm text-gray-400">Powered by Nexus & Google Search</p>
                </div>
                <div className="flex-1 flex justify-end items-center space-x-4">
                    {!isPro && (
                         <button
                            onClick={() => setShowUpgradeModal(true)}
                            className="bg-yellow-500 text-gray-900 font-bold py-2 px-4 rounded-lg hover:bg-yellow-400 transition-colors"
                        >
                            Upgrade to Pro
                        </button>
                    )}
                </div>
            </header>

            <main className="flex-1 overflow-y-auto">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    {chatHistory.map((msg) => (
                        <ChatMessage key={msg.id} message={msg} />
                    ))}
                    {isLoading && (
                         <div className="flex items-start space-x-4 py-6 animate-fade-in">
                            <div className="w-8">
                                 <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex-shrink-0 flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-white animate-pulse-fast">
                                        <path d="M10 3.5a1.5 1.5 0 0 1 3 0V5a1.5 1.5 0 0 1-3 0V3.5ZM10 5.5a1.5 1.5 0 0 0-3 0V7a1.5 1.5 0 0 0 3 0V5.5ZM10 13a1.5 1.5 0 0 1 3 0v1.5a1.5 1.5 0 0 1-3 0V13Zm-1.5-1.5a1.5 1.5 0 0 0 0 3V13A1.5 1.5 0 0 0 8.5 11.5ZM5.5 10a1.5 1.5 0 0 1 0-3H7a1.5 1.5 0 0 1 0 3H5.5Zm7.5 1.5a1.5 1.5 0 0 0-3 0V13a1.5 1.5 0 0 0 3 0v-1.5ZM10 8.5a1.5 1.5 0 0 1-3 0V7a1.5 1.5 0 0 1 3 0v1.5ZM11.5 10a1.5 1.5 0 0 0 0-3H13a1.5 1.5 0 0 0 0 3h-1.5Z" />
                                        <path fillRule="evenodd" d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm0 2a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            </div>
                            <div className="flex-1">
                                <p className="text-gray-400">Nexus is searching the web...</p>
                            </div>
                        </div>
                    )}
                    <div ref={chatEndRef} />
                </div>
            </main>

            <footer className="p-4 bg-gray-900/80 backdrop-blur-sm border-t border-gray-700/50">
                <div className="max-w-4xl mx-auto">
                    <ChatInput
                        onSendMessage={handleSendMessage}
                        isLoading={isLoading}
                        isPro={isPro}
                        isDeepSearch={isDeepSearch}
                        onDeepSearchChange={setIsDeepSearch}
                    />
                </div>
            </footer>
            {showUpgradeModal && <UpgradeModal onUpgrade={handleUpgrade} onClose={() => setShowUpgradeModal(false)} />}
        </div>
    );
};

export default App;