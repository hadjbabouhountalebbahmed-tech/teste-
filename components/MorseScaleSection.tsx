import React from 'react';
import type { MorseScaleState } from '../types';
import CollapsibleSection from './CollapsibleSection';

interface MorseScaleSectionProps {
    isOpen: boolean;
    onToggle: () => void;
    isFilled: boolean;
    state: MorseScaleState;
    onChange: (field: keyof MorseScaleState, value: number) => void;
}

const morseOptions: { id: keyof MorseScaleState, label: string, options: { label: string, value: number }[] }[] = [
    { id: 'history', label: 'Antécédents de chute', options: [{ label: 'Non', value: 0 }, { label: 'Oui', value: 25 }] },
    { id: 'secondaryDiagnosis', label: 'Diagnostic secondaire', options: [{ label: 'Non', value: 0 }, { label: 'Oui', value: 15 }] },
    { id: 'ambulatoryAid', label: 'Aide à la marche', options: [
        { label: 'Aucune / Alité / Aide soignante', value: 0 }, { label: 'Béquilles / Canne / Déambulateur', value: 15 }, { label: 'Soutien aux meubles', value: 30 }
    ]},
    { id: 'ivTherapy', label: 'Thérapie intraveineuse', options: [{ label: 'Non', value: 0 }, { label: 'Oui', value: 20 }] },
    { id: 'gait', label: 'Démarche', options: [
        { label: 'Normale / Alité / Immobile', value: 0 }, { label: 'Faible', value: 10 }, { label: 'Anormale', value: 20 }
    ]},
    { id: 'mentalStatus', label: 'État mental', options: [
        { label: 'Conscient de ses capacités', value: 0 }, { label: 'Surestime / Oublie ses limites', value: 15 }
    ]},
];

const MorseScaleSection: React.FC<MorseScaleSectionProps> = ({ isOpen, onToggle, isFilled, state, onChange }) => {
    // FIX: Cast value to number to allow summation, as Object.values can return unknown[].
    const total = Object.values(state).reduce((sum, val) => sum + Number(val), 0);

    return (
        <CollapsibleSection title={`Échelle de Morse (Risque de chute) - Total: ${total}`} isOpen={isOpen} onToggle={onToggle} isFilled={isFilled}>
            <div className="space-y-4">
                {morseOptions.map(field => (
                    <div key={field.id}>
                        <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">{field.label}</label>
                        <div className="flex flex-wrap gap-x-4 gap-y-2">
                            {field.options.map(option => (
                                <label key={option.value} className="flex items-center space-x-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name={field.id}
                                        value={option.value}
                                        checked={state[field.id] === option.value}
                                        onChange={() => onChange(field.id, option.value)}
                                        className="h-4 w-4 border-slate-300 text-teal-600 focus:ring-teal-500"
                                    />
                                    <span className="text-slate-700 dark:text-slate-300">{option.label} ({option.value} pts)</span>
                                </label>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </CollapsibleSection>
    );
};

export default MorseScaleSection;