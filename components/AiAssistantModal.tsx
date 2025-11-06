
import React, { useState, useCallback } from 'react';
import { GoogleGenAI } from "@google/genai";

interface AiAssistantModalProps {
    onClose: () => void;
}

const AiAssistantModal: React.FC<AiAssistantModalProps> = ({ onClose }) => {
    const [input, setInput] = useState('');
    const [history, setHistory] = useState<{ role: 'user' | 'model', text: string }[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSend = useCallback(async () => {
        if (!input.trim() || isLoading) return;

        const userMessage = { role: 'user' as const, text: input };
        setHistory(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);
        setError(null);

        try {
            if (!process.env.API_KEY) {
                throw new Error("API key is not configured.");
            }
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const model = ai.chats.create({ 
                model: 'gemini-2.5-pro',
                config: {
                    systemInstruction: "Tu es un assistant clinique expert pour les infirmiers et infirmières. Fournis des réponses concises, informatives et basées sur les meilleures pratiques. Cite des sources fiables lorsque c'est pertinent. N'oublie pas que tes conseils ne remplacent pas le jugement clinique professionnel, les protocoles de l'établissement ou l'avis d'un médecin.",
                }
            });

            const response = await model.sendMessage({
                message: input,
                // history: history.map(h => ({ role: h.role, parts: [{ text: h.text }] }))
            });

            const modelMessage = { role: 'model' as const, text: response.text };
            setHistory(prev => [...prev, modelMessage]);

        } catch (e) {
            console.error("AI Assistant Error:", e);
            setError("Désolé, une erreur est survenue. Veuillez réessayer.");
            setHistory(prev => [...prev, { role: 'model', text: "Désolé, une erreur est survenue." }]);
        } finally {
            setIsLoading(false);
        }
    }, [input, isLoading]);

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-2xl h-[80vh] flex flex-col">
                <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">Assistant Clinique IA</h2>
                    <button onClick={onClose} className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </header>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {history.map((msg, index) => (
                        <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-lg p-3 rounded-lg ${msg.role === 'user' ? 'bg-teal-500 text-white' : 'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200'}`}>
                                <p className="whitespace-pre-wrap">{msg.text}</p>
                            </div>
                        </div>
                    ))}
                    {isLoading && (
                        <div className="flex justify-start">
                             <div className="max-w-lg p-3 rounded-lg bg-slate-100 dark:bg-slate-700">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-pulse"></div>
                                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-pulse delay-75"></div>
                                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-pulse delay-150"></div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
                <footer className="p-4 border-t border-slate-200 dark:border-slate-700">
                    <div className="flex items-center space-x-2">
                        <textarea
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                            placeholder="Posez une question clinique..."
                            className="flex-1 p-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors resize-none"
                            rows={2}
                            disabled={isLoading}
                        />
                        <button onClick={handleSend} disabled={isLoading || !input.trim()} className="p-3 bg-teal-600 text-white rounded-lg disabled:bg-slate-400 disabled:cursor-not-allowed hover:bg-teal-700 transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        </button>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default AiAssistantModal;
