
import React from 'react';
import { UserTier } from '../types';

interface UpgradeModalProps {
    onClose: () => void;
    onUpgrade: (tier: UserTier) => void;
}

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5">
        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.052-.143Z" clipRule="evenodd" />
    </svg>
);

export const UpgradeModal: React.FC<UpgradeModalProps> = ({ onClose, onUpgrade }) => {
    return (
        <div 
            className="fixed inset-0 bg-black/95 flex items-center justify-center z-[100] animate-fade-in p-4 backdrop-blur-xl"
            aria-modal="true"
            role="dialog"
            onClick={onClose}
        >
            <div className="bg-[#0f0f13] border border-gray-800 rounded-[2.5rem] shadow-[0_0_80px_rgba(79,70,229,0.15)] max-w-4xl w-full p-6 md:p-10 text-white transform transition-all relative overflow-hidden" onClick={e => e.stopPropagation()}>
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600"></div>
                
                <div className="text-center mb-10">
                    <h2 className="text-4xl font-black bg-gradient-to-r from-white via-gray-200 to-gray-500 text-transparent bg-clip-text uppercase tracking-tighter mb-2">
                        Unlock Elite Intelligence
                    </h2>
                    <p className="text-gray-500 text-sm font-medium tracking-widest uppercase">Nexus Pro & Grand are premium research tiers</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    {/* NEXUS PRO CARD */}
                    <div className="relative group flex flex-col p-8 rounded-[2rem] bg-gray-900/40 border border-gray-800 hover:border-cyan-500/50 transition-all duration-500">
                        <div className="mb-6">
                            <h3 className="text-xl font-black text-cyan-400 uppercase tracking-tighter flex items-center">
                                Nexus Pro
                            </h3>
                            <div className="flex items-baseline mt-2">
                                <span className="text-4xl font-black text-white">$3.99</span>
                                <span className="text-gray-500 ml-2 text-sm uppercase font-bold tracking-widest">/ Month</span>
                            </div>
                        </div>

                        <ul className="space-y-4 mb-10 flex-grow">
                            <li className="flex items-start">
                                <CheckIcon />
                                <span className="ml-3 text-sm text-gray-300">Deep Multi-Site Web Analysis</span>
                            </li>
                            <li className="flex items-start">
                                <CheckIcon />
                                <span className="ml-3 text-sm text-gray-300">Fast Google Search Grounding</span>
                            </li>
                            <li className="flex items-start">
                                <CheckIcon />
                                <span className="ml-3 text-sm text-gray-300">Priority Engine Access</span>
                            </li>
                        </ul>

                        <button 
                            onClick={() => onUpgrade(UserTier.PRO)}
                            className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-black py-4 rounded-2xl transition-all shadow-lg shadow-cyan-900/20 uppercase tracking-widest text-xs"
                        >
                            Get Pro Access
                        </button>
                    </div>

                    {/* NEXUS GRAND CARD */}
                    <div className="relative group flex flex-col p-8 rounded-[2rem] bg-indigo-950/10 border-2 border-indigo-500/30 hover:border-indigo-500 transition-all duration-500 shadow-[0_0_30px_rgba(79,70,229,0.1)]">
                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-[10px] font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-lg">
                            Most Powerful
                        </div>
                        
                        <div className="mb-6">
                            <h3 className="text-xl font-black text-indigo-400 uppercase tracking-tighter flex items-center">
                                Nexus Grand
                            </h3>
                            <div className="flex items-baseline mt-2">
                                <span className="text-4xl font-black text-white">$9.99</span>
                                <span className="text-gray-500 ml-2 text-sm uppercase font-bold tracking-widest">/ Month</span>
                            </div>
                        </div>

                        <ul className="space-y-4 mb-10 flex-grow">
                            <li className="flex items-start">
                                <CheckIcon />
                                <span className="ml-3 text-sm text-gray-100 font-bold">Exhaustive Data Extraction</span>
                            </li>
                            <li className="flex items-start">
                                <CheckIcon />
                                <span className="ml-3 text-sm text-gray-100 font-bold">Maximum Reasoning Budget</span>
                            </li>
                            <li className="flex items-start">
                                <CheckIcon />
                                <span className="ml-3 text-sm text-gray-300">Cross-Reference 50+ Domains</span>
                            </li>
                            <li className="flex items-start">
                                <CheckIcon />
                                <span className="ml-3 text-sm text-gray-300">Automated Intelligence Reports</span>
                            </li>
                        </ul>

                        <button 
                            onClick={() => onUpgrade(UserTier.GRAND)}
                            className="w-full bg-gradient-to-r from-indigo-600 to-purple-700 hover:from-indigo-500 hover:to-purple-600 text-white font-black py-4 rounded-2xl transition-all shadow-xl shadow-indigo-900/40 uppercase tracking-widest text-xs"
                        >
                            Get Grand Access
                        </button>
                    </div>
                </div>

                <div className="flex flex-col items-center">
                    <button onClick={onClose} className="text-gray-600 hover:text-white text-[10px] font-bold uppercase tracking-widest transition-colors mb-4">
                        Continue with free version
                    </button>
                    <p className="text-[9px] text-gray-700 uppercase tracking-[0.3em] font-black">
                        Nexus Core Engine &bull; Built by Mohammed EHAN
                    </p>
                </div>
            </div>
        </div>
    );
};
