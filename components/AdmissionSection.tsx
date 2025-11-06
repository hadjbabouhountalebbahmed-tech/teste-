
import React from 'react';
import type { FormState } from '../types';
import CollapsibleSection from './CollapsibleSection';

interface AdmissionSectionProps {
    isOpen: boolean;
    onToggle: () => void;
    isFilled: boolean;
    state: FormState;
    onChange: (field: keyof FormState, value: any) => void;
}

const admissionOptions = [
    { value: 'Patient admis du domicile.', label: 'Patient admis du domicile.' },
    { value: 'Patient admis de l\'urgence.', label: 'Patient admis de l\'urgence.' },
    { value: 'Allergies vérifiées et signalées au dossier.', label: 'Allergies vérifiées et signalées au dossier.' },
];
const orientationOptions = [
    { value: 'Temps', label: 'Temps' },
    { value: 'Espace', label: 'Espace' },
    { value: 'Personne', label: 'Personne' },
];
const autonomieOptions = [
    { value: 'Autonome', label: 'Autonome' },
    { value: 'Aide partielle', label: 'Aide partielle' },
    { value: 'Aide complète', label: 'Aide complète' },
];

const AdmissionSection: React.FC<AdmissionSectionProps> = ({ isOpen, onToggle, isFilled, state, onChange }) => {
    return (
        <CollapsibleSection title="Section Admission" isOpen={isOpen} onToggle={onToggle} isFilled={isFilled}>
            <div className="space-y-6">
                <div>
                    <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Détails d'admission</h3>
                    {admissionOptions.map(option => (
                        <label key={option.value} className="flex items-center space-x-3 mb-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={state.admissionCheckboxes.includes(option.value)}
                                onChange={() => {
                                    const current = state.admissionCheckboxes;
                                    const next = current.includes(option.value)
                                        ? current.filter(item => item !== option.value)
                                        : [...current, option.value];
                                    onChange('admissionCheckboxes', next);
                                }}
                                className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                            />
                            <span className="text-slate-700 dark:text-slate-300">{option.label}</span>
                        </label>
                    ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Orientation</h3>
                        {orientationOptions.map(option => (
                            <label key={option.value} className="flex items-center space-x-3 mb-2 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={state.orientation.includes(option.value)}
                                    onChange={() => {
                                        const current = state.orientation;
                                        const next = current.includes(option.value)
                                            ? current.filter(item => item !== option.value)
                                            : [...current, option.value];
                                        onChange('orientation', next);
                                    }}
                                    className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                                />
                                <span className="text-slate-700 dark:text-slate-300">{option.label}</span>
                            </label>
                        ))}
                    </div>
                    <div>
                        <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Autonomie fonctionnelle</h3>
                        {autonomieOptions.map(option => (
                             <label key={option.value} className="flex items-center space-x-3 mb-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="autonomie"
                                    value={option.value}
                                    checked={state.autonomie === option.value}
                                    onChange={(e) => onChange('autonomie', e.target.value)}
                                    className="h-4 w-4 border-slate-300 text-teal-600 focus:ring-teal-500"
                                />
                                <span className="text-slate-700 dark:text-slate-300">{option.label}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div>
                    <label htmlFor="effetsPersonnels" className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Effets personnels</label>
                    <input
                        type="text"
                        id="effetsPersonnels"
                        value={state.effetsPersonnels}
                        onChange={(e) => onChange('effetsPersonnels', e.target.value)}
                        className="w-full p-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
                        placeholder="Ex: Lunettes, prothèses dentaires, etc."
                    />
                </div>
                
                <div className="space-y-4">
                     <label className="flex items-center space-x-3 cursor-pointer">
                        <input type="checkbox" checked={state.accesVeineux} onChange={e => onChange('accesVeineux', e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"/>
                        <span className="text-slate-700 dark:text-slate-300">Accès veineux (CVP)</span>
                    </label>
                    {state.accesVeineux && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-7">
                            <input type="text" value={state.accesVeineux_gauge} onChange={e => onChange('accesVeineux_gauge', e.target.value)} placeholder="Calibre (ex: 20G)" className="p-2 w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-md"/>
                            <input type="text" value={state.accesVeineux_site} onChange={e => onChange('accesVeineux_site', e.target.value)} placeholder="Site (ex: Avant-bras G)" className="p-2 w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-md"/>
                        </div>
                    )}

                    <label className="flex items-center space-x-3 cursor-pointer">
                        <input type="checkbox" checked={state.piccLine} onChange={e => onChange('piccLine', e.target.checked)} className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"/>
                        <span className="text-slate-700 dark:text-slate-300">PICC Line</span>
                    </label>
                    {state.piccLine && (
                         <div className="pl-7">
                            <input type="text" value={state.piccLine_site} onChange={e => onChange('piccLine_site', e.target.value)} placeholder="Site (ex: Bras D)" className="p-2 w-full border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-md"/>
                        </div>
                    )}
                </div>

            </div>
        </CollapsibleSection>
    );
};

export default AdmissionSection;
