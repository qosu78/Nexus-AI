
import React, { useState, useRef, useEffect } from 'react';
import { ChatInput } from './components/ChatInput';
import { ChatMessage } from './components/ChatMessage';
import { UpgradeModal } from './components/UpgradeModal';
import { createChat, sendMessageStream } from './services/geminiService';
import { ChatMessage as ChatMessageType, Role, Source, ModelType, UserTier } from './types';
import type { Chat } from '@google/genai';

declare global {
    interface Window {
        SpeechRecognition: any;
        webkitSpeechRecognition: any;
    }
}

const INITIAL_MESSAGE: ChatMessageType = {
    id: 'initial',
    role: Role.AI,
    text: "# Hello! I am Nexus.\nI've been upgraded with powerful web-intelligence and deep-scraping capabilities. I can research any topic, extract deep insights from multiple websites, and provide you with comprehensive data reports.\n\nHow can I help you today?"
};

const App: React.FC = () => {
    const [chatHistory, setChatHistory] = useState<ChatMessageType[]>([INITIAL_MESSAGE]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [userTier, setUserTier] = useState<UserTier>(UserTier.FREE);
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [selectedModel, setSelectedModel] = useState<ModelType>(ModelType.NEXUS);
    const [inputText, setInputText] = useState('');
    const [isRecording, setIsRecording] = useState(false);

    const chatEndRef = useRef<HTMLDivElement>(null);
    const recognitionRef = useRef<any>(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [chatHistory]);

    const handleSendMessage = async (message: string) => {
        if (!message.trim() || isLoading) return;

        setIsLoading(true);
        setError(null);
        setInputText('');

        const userMsg: ChatMessageType = { id: Date.now().toString(), role: Role.USER, text: message };
        const aiMsgId = (Date.now() + 1).toString();
        const initialAiMsg: ChatMessageType = { 
            id: aiMsgId, 
            role: Role.AI, 
            text: '', 
            sources: [], 
            modelType: selectedModel 
        };
        
        const updatedHistory = [...chatHistory, userMsg];
        setChatHistory([...updatedHistory, initialAiMsg]);

        const chatSession = createChat(selectedModel, updatedHistory);

        await sendMessageStream(
            chatSession,
            message,
            (chunk) => setChatHistory(prev => prev.map(m => m.id === aiMsgId ? { ...m, text: m.text + chunk } : m)),
            (sources) => setChatHistory(prev => prev.map(m => m.id === aiMsgId ? { ...m, sources: [...(m.sources || []), ...sources] } : m)),
            () => setIsLoading(false),
            (err) => {
                setError(err);
                setIsLoading(false);
                setChatHistory(prev => prev.map(m => m.id === aiMsgId ? { ...m, text: "I encountered an error during the extraction process. Please check your query or network." } : m));
            }
        );
    };

    const handleToggleRecording = () => {
        if (isRecording) {
            recognitionRef.current?.stop();
            return;
        }
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) return;
        
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.onstart = () => setIsRecording(true);
        recognitionRef.current.onend = () => setIsRecording(false);
        recognitionRef.current.onresult = (e: any) => {
            let transcript = '';
            for (let i = e.resultIndex; i < e.results.length; ++i) {
                transcript += e.results[i][0].transcript;
            }
            setInputText(transcript);
        };
        recognitionRef.current.start();
    };

    const handleUpgrade = (tier: UserTier) => {
        setUserTier(tier);
        setSelectedModel(tier === UserTier.GRAND ? ModelType.NEXUS_GRAND : ModelType.NEXUS_PRO);
        setShowUpgradeModal(false);
        setChatHistory(prev => [...prev, {
            id: Date.now().toString(),
            role: Role.AI,
            text: `### System Upgrade Successful\nYou have unlocked **Nexus ${tier === UserTier.GRAND ? 'Grand' : 'Pro'}**. Your intelligence engine is now operating at peak efficiency.`
        }]);
    };

    return (
        <div className="flex flex-col h-screen bg-[#070709] text-white selection:bg-indigo-500/30">
            <header className="px-6 py-4 border-b border-gray-800/50 flex justify-between items-center bg-[#070709]/80 backdrop-blur-2xl sticky top-0 z-20">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 via-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-900/20 rotate-3 transition-transform hover:rotate-0">
                        <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    </div>
                    <div>
                        <h1 className="text-xl font-black tracking-tighter uppercase italic flex items-center">
                            Nexus Scraper
                            <span className="ml-2 px-1.5 py-0.5 rounded bg-gray-800 text-[8px] font-bold text-gray-400 border border-gray-700">V4.5</span>
                        </h1>
                        <div className="flex items-center space-x-1.5">
                             <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                             <span className="text-[9px] text-gray-500 font-black uppercase tracking-widest">Intelligence System Active</span>
                        </div>
                    </div>
                </div>
                {userTier === UserTier.FREE ? (
                    <button 
                        onClick={() => setShowUpgradeModal(true)}
                        className="text-[10px] font-black px-5 py-2.5 bg-indigo-600 text-white rounded-full hover:bg-indigo-500 transition-all uppercase tracking-widest shadow-lg shadow-indigo-900/30 active:scale-95"
                    >
                        Go Elite
                    </button>
                ) : (
                    <div className={`px-4 py-1.5 rounded-full border ${userTier === UserTier.GRAND ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400' : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'}`}>
                        <span className="text-[10px] font-black uppercase tracking-widest">
                            {userTier === UserTier.GRAND ? 'Grand Member' : 'Pro Member'}
                        </span>
                    </div>
                )}
            </header>

            <main className="flex-1 overflow-y-auto scrollbar-hide bg-[radial-gradient(circle_at_50%_0%,_#111115_0%,_#070709_100%)]">
                <div className="max-w-3xl mx-auto py-8">
                    {error && (
                        <div className="mx-4 mb-8 p-4 bg-red-950/20 border border-red-500/30 rounded-2xl text-red-400 text-xs font-bold uppercase tracking-wide flex items-center">
                            <svg className="w-5 h-5 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                            {error}
                        </div>
                    )}
                    {chatHistory.map(msg => (
                        <ChatMessage key={msg.id} message={msg} />
                    ))}
                    <div ref={chatEndRef} />
                </div>
            </main>

            <footer className="p-4 md:p-8 bg-gradient-to-t from-[#070709] via-[#070709] to-transparent">
                <div className="max-w-3xl mx-auto">
                    <ChatInput
                        onSendMessage={handleSendMessage}
                        isLoading={isLoading}
                        userTier={userTier}
                        isRecording={isRecording}
                        onToggleRecording={handleToggleRecording}
                        selectedModel={selectedModel}
                        onModelChange={setSelectedModel}
                        onShowUpgrade={() => setShowUpgradeModal(true)}
                        inputText={inputText}
                        onInputChange={setInputText}
                    />
                    <div className="flex flex-col items-center mt-6">
                        <p className="text-[9px] text-gray-700 uppercase tracking-[0.3em] font-black">
                            Nexus Intelligence &bull; Built by Mohammed EHAN
                        </p>
                    </div>
                </div>
            </footer>
            {showUpgradeModal && <UpgradeModal onUpgrade={handleUpgrade} onClose={() => setShowUpgradeModal(false)} />}
        </div>
    );
};

export default App;
