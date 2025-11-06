
import React, { useState, useEffect, useRef } from 'react';

interface PatientTabsProps {
    patientIds: string[];
    activePatientId: string | null;
    onSelect: (id: string) => void;
    onAdd: () => void;
    onDelete: (id: string) => void;
    onRename: (oldId: string, newId: string) => void;
    nextRoomNumber: number;
    onNextRoomNumberChange: (num: number) => void;
}

const PatientTab: React.FC<{
    id: string;
    isActive: boolean;
    onSelect: () => void;
    onDelete: () => void;
    onRename: (newId: string) => void;
}> = ({ id, isActive, onSelect, onDelete, onRename }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editText, setEditText] = useState(id);
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isEditing) {
            inputRef.current?.focus();
            inputRef.current?.select();
        }
    }, [isEditing]);

    const handleRename = () => {
        if (editText.trim() && editText.trim() !== id) {
            onRename(editText.trim());
        }
        setIsEditing(false);
    };

    return (
        <div className={`flex items-center rounded-t-lg px-4 py-2 cursor-pointer border-b-2 ${isActive ? 'bg-white dark:bg-slate-800 border-teal-500' : 'bg-slate-100 dark:bg-slate-800/50 border-transparent hover:bg-slate-200 dark:hover:bg-slate-700'}`}>
            {isEditing ? (
                <input
                    ref={inputRef}
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onBlur={handleRename}
                    onKeyDown={(e) => e.key === 'Enter' && handleRename()}
                    className="bg-transparent text-sm font-medium p-0 m-0 border-0 focus:ring-0"
                />
            ) : (
                <span onClick={onSelect} onDoubleClick={() => setIsEditing(true)} className={`text-sm font-medium ${isActive ? 'text-teal-600 dark:text-teal-400' : 'text-slate-600 dark:text-slate-300'}`}>
                    {id}
                </span>
            )}
            <button onClick={onDelete} className="ml-2 p-1 rounded-full text-slate-400 hover:bg-red-100 hover:text-red-500 dark:hover:bg-red-900/50">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </div>
    );
};

const PatientTabs: React.FC<PatientTabsProps> = ({ patientIds, activePatientId, onSelect, onAdd, onDelete, onRename, nextRoomNumber, onNextRoomNumberChange }) => {
    return (
        <div className="flex items-center border-b border-slate-200 dark:border-slate-700">
            <div className="flex space-x-1">
                {patientIds.map(id => (
                    <PatientTab
                        key={id}
                        id={id}
                        isActive={id === activePatientId}
                        onSelect={() => onSelect(id)}
                        onDelete={() => onDelete(id)}
                        onRename={(newId) => onRename(id, newId)}
                    />
                ))}
            </div>
            <button onClick={onAdd} className="ml-2 p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            </button>
             <div className="ml-auto flex items-center text-sm">
                <label htmlFor="next-room-number" className="text-slate-500 dark:text-slate-400 mr-2">Proch. Ch.:</label>
                <input
                    type="number"
                    id="next-room-number"
                    value={nextRoomNumber}
                    onChange={(e) => onNextRoomNumberChange(parseInt(e.target.value, 10) || 101)}
                    className="w-20 p-1 bg-slate-100 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md"
                />
            </div>
        </div>
    );
};

export default PatientTabs;
