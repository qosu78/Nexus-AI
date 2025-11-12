import React, { useEffect, useRef, useState } from 'react';
import { UserProfile } from '../types';

// FIX: Add global declaration for window.google to solve TypeScript errors
declare global {
    interface Window {
        google: any;
    }
}

// Simple JWT decoder to extract user profile without full validation on the client-side
function jwt_decode(token: string): any {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        return JSON.parse(jsonPayload);
    } catch (e) {
        console.error("Failed to decode JWT", e);
        return null;
    }
}

interface LoginScreenProps {
    onLoginSuccess: (user: UserProfile) => void;
}

const ConfigIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-cyan-400 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

export const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess }) => {
    const googleButtonRef = useRef<HTMLDivElement>(null);
    const [clientId, setClientId] = useState<string | null>(() => {
        const storedId = localStorage.getItem('googleClientId');
        return storedId && !storedId.startsWith('YOUR_GOOGLE_CLIENT_ID') ? storedId : null;
    });
    const [inputClientId, setInputClientId] = useState('');
    const [error, setError] = useState<string | null>(null);

    const initializeGoogleSignIn = (id: string) => {
        if (!window.google || !googleButtonRef.current) return;
        try {
            window.google.accounts.id.initialize({
                client_id: id,
                callback: (response: any) => {
                    const userObject = jwt_decode(response.credential);
                    if (userObject) {
                        onLoginSuccess({
                            name: userObject.name,
                            email: userObject.email,
                            picture: userObject.picture,
                        });
                    } else {
                        console.error("Could not decode user object from credential");
                        setError("Login failed: Could not decode user credential.");
                    }
                }
            });
    
            window.google.accounts.id.renderButton(
                googleButtonRef.current,
                { theme: "outline", size: "large", type: 'standard', text: 'signin_with' }
            );

            window.google.accounts.id.prompt();
        } catch (err) {
            console.error("Google Sign-In initialization failed", err);
            setError("Initialization failed. Please check your Client ID and try again.");
            // Clear the bad ID so the user can re-enter it
            localStorage.removeItem('googleClientId');
            setClientId(null);
        }
    };

    useEffect(() => {
        if (!clientId) {
            return; // Don't initialize if we don't have a Client ID
        }

        if (!window.google) {
            const timeoutId = setTimeout(() => {
                if (window.google) {
                    initializeGoogleSignIn(clientId);
                }
            }, 200);
            return () => clearTimeout(timeoutId);
        }
        
        initializeGoogleSignIn(clientId);
    }, [clientId]);


    const handleSaveClientId = () => {
        const trimmedId = inputClientId.trim();
        if (trimmedId && trimmedId.endsWith('.apps.googleusercontent.com')) {
            localStorage.setItem('googleClientId', trimmedId);
            setClientId(trimmedId);
            setError(null);
        } else {
            setError("Please enter a valid Google Client ID.");
        }
    };

    return (
        <div className="flex flex-col h-screen bg-gray-900 text-white font-sans items-center justify-center animate-fade-in">
            <div className="text-center p-8 bg-gray-800/50 border border-gray-700 rounded-2xl shadow-2xl max-w-lg w-full">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 text-transparent bg-clip-text mb-2">
                    Deep Search AI Chat
                </h1>
                
                {!clientId ? (
                    <div className="mt-8">
                        <ConfigIcon />
                        <h2 className="text-xl font-semibold text-cyan-300">Set up Google Login</h2>
                        <p className="text-gray-300 mt-2">
                            Please provide your Google Client ID to enable sign-in.
                        </p>
                        {error && <p className="text-red-400 text-sm mt-4 p-2 bg-red-900/50 rounded-md">{error}</p>}
                        <div className="mt-4">
                            <input
                                type="text"
                                value={inputClientId}
                                onChange={(e) => setInputClientId(e.target.value)}
                                placeholder="paste-your-client-id.apps.googleusercontent.com"
                                className="w-full bg-gray-900 text-white placeholder-gray-500 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow duration-300"
                                aria-label="Google Client ID"
                            />
                            <button 
                                onClick={handleSaveClientId}
                                className="w-full mt-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-3 px-4 rounded-lg hover:opacity-90 transition-opacity"
                            >
                                Save and Continue
                            </button>
                        </div>
                        <p className="text-xs text-gray-500 mt-4">
                            This is stored only in your browser. You can get a Client ID from the{' '}
                            <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                                Google Cloud Console
                            </a>.
                        </p>
                    </div>
                ) : (
                    <>
                        <p className="text-gray-300 my-8">Sign in with Google to continue</p>
                        {error && <p className="text-red-400 text-sm my-4 p-2 bg-red-900/50 rounded-md">{error}</p>}
                        <div ref={googleButtonRef} className="flex justify-center"></div>
                    </>
                )}
            </div>
        </div>
    );
};
