
import React, { useState } from 'react';

interface ShiftReportModalProps {
    isOpen: boolean;
    onClose: () => void;
    onGenerate: (shift: string) => void;
    isGenerating: boolean;
    reportContent: string;
    error: string | null;
}

const ShiftReportModal: React.FC<ShiftReportModalProps> = ({ isOpen, onClose, onGenerate, isGenerating, reportContent, error }) => {
    const [shift, setShift] = useState('Jour');

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-3xl h-[80vh] flex flex-col">
                <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">Rapport de Quart</h2>
                    <button onClick={onClose} className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </header>
                <div className="flex-1 overflow-y-auto p-4">
                    {reportContent ? (
                        <pre className="whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-300 font-sans">{reportContent}</pre>
                    ) : (
                        <div className="text-center text-slate-500 py-10">Générez un rapport pour le voir ici.</div>
                    )}
                    {isGenerating && (
                        <div className="text-center py-10">
                            <svg className="animate-spin mx-auto h-8 w-8 text-teal-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                            <p className="mt-2">Génération du rapport...</p>
                        </div>
                    )}
                    {error && <div className="p-3 text-sm text-red-800 bg-red-100 dark:bg-red-900/30 dark:text-red-300 rounded-lg">{error}</div>}
                </div>
                <footer className="p-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                        <label htmlFor="shift-select" className="text-sm font-medium">Quart:</label>
                        <select id="shift-select" value={shift} onChange={e => setShift(e.target.value)} className="p-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-md">
                            <option>Jour</option>
                            <option>Soir</option>
                            <option>Nuit</option>
                        </select>
                    </div>
                    <button onClick={() => onGenerate(shift)} disabled={isGenerating} className="px-4 py-2 bg-teal-600 text-white font-semibold rounded-lg shadow-md hover:bg-teal-700 disabled:bg-slate-400">
                        {isGenerating ? 'En cours...' : 'Générer le rapport'}
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default ShiftReportModal;
