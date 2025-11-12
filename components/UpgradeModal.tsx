
import React from 'react';

interface UpgradeModalProps {
    onClose: () => void;
    onUpgrade: () => void;
}

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-cyan-400">
        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.052-.143Z" clipRule="evenodd" />
    </svg>
);


export const UpgradeModal: React.FC<UpgradeModalProps> = ({ onClose, onUpgrade }) => {
    return (
        <div 
            className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 animate-fade-in"
            aria-modal="true"
            role="dialog"
        >
            <div className="bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl max-w-md w-full m-4 p-8 text-white transform transition-all" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text">
                        Unlock Nexus 2.0
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white" aria-label="Close modal">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <p className="text-gray-300 mb-6">Upgrade to get access to our most powerful features and provide more insightful answers.</p>
                
                <ul className="space-y-3 mb-8">
                    <li className="flex items-center">
                        <CheckIcon />
                        <span className="ml-3">Access our most powerful AI model (Nexus 2.0)</span>
                    </li>
                    <li className="flex items-center">
                        <CheckIcon />
                        <span className="ml-3">Deeper, more comprehensive search results</span>
                    </li>
                    <li className="flex items-center">
                        <CheckIcon />
                        <span className="ml-3">Priority access to new features</span>
                    </li>
                </ul>

                <button 
                    onClick={onUpgrade}
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition-opacity text-lg"
                >
                    Subscribe for $3.99/month
                </button>
                <p className="text-center text-xs text-gray-500 mt-4">*This is a demo. No real payment will be processed.</p>
            </div>
        </div>
    );
};