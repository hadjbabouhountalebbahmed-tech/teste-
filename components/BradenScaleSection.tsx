import React from 'react';
import type { BradenScaleState } from '../types';
import CollapsibleSection from './CollapsibleSection';

interface BradenScaleSectionProps {
    isOpen: boolean;
    onToggle: () => void;
    isFilled: boolean;
    state: BradenScaleState;
    onChange: (field: keyof BradenScaleState, value: number) => void;
}

const bradenOptions: { id: keyof BradenScaleState, label: string, options: { label: string, value: number }[] }[] = [
    { id: 'sensoryPerception', label: 'Perception sensorielle', options: [
        { label: '1. Complètement limitée', value: 1 }, { label: '2. Très limitée', value: 2 }, { label: '3. Légèrement limitée', value: 3 }, { label: '4. Pas de déficience', value: 4 }
    ]},
    { id: 'moisture', label: 'Humidité', options: [
        { label: '1. Constamment humide', value: 1 }, { label: '2. Très humide', value: 2 }, { label: '3. Occasionnellement humide', value: 3 }, { label: '4. Rarement humide', value: 4 }
    ]},
    { id: 'activity', label: 'Activité', options: [
        { label: '1. Alité', value: 1 }, { label: '2. Au fauteuil', value: 2 }, { label: '3. Marche occasionnellement', value: 3 }, { label: '4. Marche fréquemment', value: 4 }
    ]},
    { id: 'mobility', label: 'Mobilité', options: [
        { label: '1. Complètement immobile', value: 1 }, { label: '2. Très limitée', value: 2 }, { label: '3. Légèrement limitée', value: 3 }, { label: '4. Pas de limitation', value: 4 }
    ]},
    { id: 'nutrition', label: 'Nutrition', options: [
        { label: '1. Très pauvre', value: 1 }, { label: '2. Probablement inadéquate', value: 2 }, { label: '3. Adéquate', value: 3 }, { label: '4. Excellente', value: 4 }
    ]},
    { id: 'frictionAndShear', label: 'Friction et cisaillement', options: [
        { label: '1. Problème', value: 1 }, { label: '2. Problème potentiel', value: 2 }, { label: '3. Pas de problème apparent', value: 3 }
    ]},
];

const BradenScaleSection: React.FC<BradenScaleSectionProps> = ({ isOpen, onToggle, isFilled, state, onChange }) => {
    // FIX: Cast value to number to allow summation, as Object.values can return unknown[].
    const total = Object.values(state).reduce((sum, val) => sum + Number(val), 0);

    return (
        <CollapsibleSection title={`Échelle de Braden (Risque de plaie de pression) - Total: ${total}`} isOpen={isOpen} onToggle={onToggle} isFilled={isFilled}>
            <div className="space-y-4">
                {bradenOptions.map(field => (
                    <div key={field.id}>
                        <label className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">{field.label}</label>
                        <select
                            value={state[field.id]}
                            onChange={(e) => onChange(field.id, parseInt(e.target.value, 10))}
                            className="w-full p-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
                        >
                            {field.options.map(option => (
                                <option key={option.value} value={option.value}>{option.label}</option>
                            ))}
                        </select>
                    </div>
                ))}
            </div>
        </CollapsibleSection>
    );
};

export default BradenScaleSection;