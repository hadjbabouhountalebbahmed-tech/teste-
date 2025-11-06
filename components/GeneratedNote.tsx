
import React from 'react';
import type { NoteEntry, LayoutSettings } from '../types';

interface GeneratedNoteProps {
    noteEntries: NoteEntry[];
    onUpdateEntry: (id: string, newContent: string) => void;
    onDeleteEntry: (id: string) => void;
    isGenerating: boolean;
    error: string | null;
    isFormEmpty: boolean;
    onGenerate: () => void;
    onReset: () => void;
    onCopy: () => void;
    isCopied: boolean;
    backgroundImage: string | null;
    layoutSettings: LayoutSettings;
}

const GeneratedNote: React.FC<GeneratedNoteProps> = ({
    noteEntries, onUpdateEntry, onDeleteEntry, isGenerating, error, isFormEmpty, onGenerate, onReset, onCopy, isCopied, backgroundImage, layoutSettings
}) => {
    return (
        <div className="sticky top-8 flex flex-col h-[calc(100vh-4rem)]">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Note d'Évolution</h2>
            <div className="flex-grow bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 p-2 flex flex-col">
                <div className="flex justify-between items-center p-2 mb-2 border-b border-slate-200 dark:border-slate-700">
                    <h3 className="font-semibold">Aperçu</h3>
                    <div className="flex items-center space-x-2">
                        <button onClick={onCopy} disabled={!noteEntries.length} className="relative p-2 text-slate-500 disabled:text-slate-300 dark:disabled:text-slate-600 hover:text-teal-600 dark:hover:text-teal-400 disabled:cursor-not-allowed transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                            {isCopied && <span className="absolute -top-6 -right-2 bg-slate-700 text-white text-xs px-2 py-1 rounded">Copié!</span>}
                        </button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-2 relative bg-slate-50 dark:bg-slate-900/50 rounded-lg">
                    {backgroundImage && (
                        <img src={backgroundImage} alt="Formulaire en arrière-plan" className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none" />
                    )}
                    <div className="relative z-10" style={{ fontFamily: layoutSettings.fontFamily, opacity: layoutSettings.opacity / 100 }}>
                        {noteEntries.length > 0 ? (
                            <div className="space-y-4">
                                {noteEntries.map(entry => (
                                     <div key={entry.id} className="grid grid-cols-[auto_1fr_auto] items-start gap-x-4">
                                        <div className="font-mono text-sm text-slate-600 dark:text-slate-400 pt-1">{entry.timestamp} -</div>
                                        <textarea
                                            value={entry.content}
                                            onChange={(e) => onUpdateEntry(entry.id, e.target.value)}
                                            className="w-full p-1 bg-transparent focus:bg-white/50 dark:focus:bg-slate-700/50 rounded-md resize-none border-0 focus:ring-1 focus:ring-teal-500 leading-relaxed"
                                            rows={entry.content.split('\n').length || 1}
                                            style={{ fontSize: `${layoutSettings.fontSize}pt`, fontWeight: layoutSettings.fontWeight, lineHeight: layoutSettings.lineHeight }}
                                        />
                                        <button onClick={() => onDeleteEntry(entry.id)} className="p-1 text-slate-400 hover:text-red-500">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                                        </button>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-slate-500 text-center py-10">La note générée apparaîtra ici.</p>
                        )}
                    </div>
                </div>
            </div>

            <div className="mt-4 p-4 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
                {error && <div className="mb-4 p-3 text-sm text-red-800 bg-red-100 dark:bg-red-900/30 dark:text-red-300 rounded-lg">{error}</div>}
                <div className="grid grid-cols-2 gap-3">
                    <button onClick={onGenerate} disabled={isFormEmpty || isGenerating} className="w-full px-4 py-3 bg-teal-600 text-white font-semibold rounded-lg shadow-md hover:bg-teal-700 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed transition-all flex items-center justify-center">
                        {isGenerating ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Génération...
                            </>
                        ) : "Générer / Ajouter"}
                    </button>
                    <button onClick={onReset} className="w-full px-4 py-3 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors">
                        Réinitialiser
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GeneratedNote;
