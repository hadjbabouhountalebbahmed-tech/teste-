
import React from 'react';

interface ZplLabelModalProps {
    isOpen: boolean;
    onClose: () => void;
    zplCode: string;
}

const ZplLabelModal: React.FC<ZplLabelModalProps> = ({ isOpen, onClose, zplCode }) => {
    if (!isOpen) return null;

    const handleCopy = () => {
        navigator.clipboard.writeText(zplCode);
        alert('Code ZPL copié dans le presse-papiers !');
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg">
                <header className="p-4 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">Code Étiquette ZPL</h2>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </header>
                <div className="p-6">
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                        Copiez ce code et envoyez-le à une imprimante ZPL pour imprimer l'étiquette du patient.
                    </p>
                    <pre className="bg-slate-100 dark:bg-slate-900 p-4 rounded-md text-sm text-slate-700 dark:text-slate-300 overflow-x-auto">
                        <code>{zplCode}</code>
                    </pre>
                </div>
                <footer className="p-4 border-t border-slate-200 dark:border-slate-700 flex justify-end">
                    <button onClick={handleCopy} className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700">
                        Copier le code
                    </button>
                </footer>
            </div>
        </div>
    );
};

export default ZplLabelModal;
