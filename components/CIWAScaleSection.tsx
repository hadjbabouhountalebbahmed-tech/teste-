import React from 'react';
import type { CIWAScaleState } from '../types';
import CollapsibleSection from './CollapsibleSection';

interface CIWAScaleSectionProps {
    isOpen: boolean;
    onToggle: () => void;
    isFilled: boolean;
    state: CIWAScaleState;
    onChange: (field: keyof CIWAScaleState, value: number) => void;
}

const ciwaOptions: { id: keyof CIWAScaleState, label: string, options: { label: string, value: number }[] }[] = [
    { id: 'nauseaVomiting', label: 'Nausées et vomissements', options: [ {label: '0 - Aucune', value: 0}, {label: '4 - Modérées', value: 4}, {label: '7 - Sévères', value: 7} ]},
    { id: 'tremor', label: 'Tremblements', options: [ {label: '0 - Aucun', value: 0}, {label: '4 - Modérés', value: 4}, {label: '7 - Sévères', value: 7} ]},
    { id: 'paroxysmalSweats', label: 'Sueurs paroxystiques', options: [ {label: '0 - Aucune', value: 0}, {label: '4 - Modérées', value: 4}, {label: '7 - Sévères', value: 7} ]},
    { id: 'anxiety', label: 'Anxiété', options: [ {label: '0 - Aucune', value: 0}, {label: '4 - Modérée', value: 4}, {label: '7 - Sévère', value: 7} ]},
    { id: 'agitation', label: 'Agitation', options: [ {label: '0 - Aucune', value: 0}, {label: '4 - Modérée', value: 4}, {label: '7 - Sévère', value: 7} ]},
    { id: 'tactileDisturbances', label: 'Troubles tactiles', options: [ {label: '0 - Aucun', value: 0}, {label: '7 - Hallucinations', value: 7} ]},
    { id: 'auditoryDisturbances', label: 'Troubles auditifs', options: [ {label: '0 - Aucun', value: 0}, {label: '7 - Hallucinations', value: 7} ]},
    { id: 'visualDisturbances', label: 'Troubles visuels', options: [ {label: '0 - Aucun', value: 0}, {label: '7 - Hallucinations', value: 7} ]},
    { id: 'headache', label: 'Céphalées, sensation de tête pleine', options: [ {label: '0 - Aucune', value: 0}, {label: '7 - Sévères', value: 7} ]},
    { id: 'orientation', label: 'Orientation et niveau de conscience', options: [ {label: '0 - Orienté', value: 0}, {label: '4 - Désorienté', value: 4} ]}
];

const CIWAScaleSection: React.FC<CIWAScaleSectionProps> = ({ isOpen, onToggle, isFilled, state, onChange }) => {
    // FIX: Cast value to number to allow summation, as Object.values can return unknown[].
    const total = Object.values(state).reduce((sum, val) => sum + Number(val), 0);

    return (
        <CollapsibleSection title={`Échelle CIWA-Ar (Sevrage d'alcool) - Total: ${total}`} isOpen={isOpen} onToggle={onToggle} isFilled={isFilled}>
            <div className="space-y-4">
                {ciwaOptions.map(field => (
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

export default CIWAScaleSection;