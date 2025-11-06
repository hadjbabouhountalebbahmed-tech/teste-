
import React, { useState } from 'react';

interface SaveLoadProps {
  savedStates: string[];
  onSave: (name: string) => void;
  onLoad: (name: string) => void;
  onDelete: (name: string) => void;
}

const SaveLoad: React.FC<SaveLoadProps> = ({ savedStates, onSave, onLoad, onDelete }) => {
  const [saveName, setSaveName] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  
  const handleSave = () => {
    if (saveName.trim()) {
      onSave(saveName.trim());
      setSaveName('');
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 overflow-hidden">
        <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center p-4 text-left font-bold text-slate-700 dark:text-slate-300">
           Gabarits
            <svg className={`w-6 h-6 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
        </button>
        {isOpen && (
            <div className="p-4 border-t border-slate-200 dark:border-slate-700 space-y-4">
                <div>
                    <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Sauvegarder la configuration actuelle</h3>
                    <div className="flex space-x-2">
                    <input
                        type="text"
                        value={saveName}
                        onChange={(e) => setSaveName(e.target.value)}
                        placeholder="Nom du gabarit..."
                        className="flex-grow p-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
                    />
                    <button onClick={handleSave} className="px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700">
                        Sauver
                    </button>
                    </div>
                </div>
                {savedStates.length > 0 && (
                    <div>
                        <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Charger un gabarit</h3>
                        <div className="max-h-32 overflow-y-auto space-y-2 pr-2">
                        {savedStates.map(name => (
                            <div key={name} className="flex justify-between items-center bg-slate-50 dark:bg-slate-700/50 p-2 rounded-md">
                            <span className="text-slate-700 dark:text-slate-300">{name}</span>
                            <div className="space-x-1">
                                <button onClick={() => onLoad(name)} className="px-2 py-1 text-xs bg-teal-100 text-teal-800 rounded-md hover:bg-teal-200">Charger</button>
                                <button onClick={() => onDelete(name)} className="px-2 py-1 text-xs bg-red-100 text-red-800 rounded-md hover:bg-red-200">Suppr.</button>
                            </div>
                            </div>
                        ))}
                        </div>
                    </div>
                )}
            </div>
        )}
    </div>
  );
};

export default SaveLoad;
