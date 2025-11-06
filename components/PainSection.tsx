
import React from 'react';
import type { PainState, Option } from '../types';
import CheckboxGroup from './CheckboxGroup';

interface PainSectionProps {
  data: { id: keyof PainState, label: string, type: 'checkbox' | 'radio' | 'text', options?: Option[] }[];
  painState: PainState;
  onCheckboxChange: (field: keyof PainState, value: string) => void;
  onRadioChange: (field: keyof PainState, value: string) => void;
  onSiteChange: (value: string) => void;
  onMedicamentChange: (value: string) => void;
  onNonPharmaChange: (value: string) => void;
}

const PainSection: React.FC<PainSectionProps> = ({ data, painState, onCheckboxChange, onRadioChange, onSiteChange, onMedicamentChange, onNonPharmaChange }) => {
  return (
    <div className="space-y-6">
      {data.map(field => (
        <div key={field.id}>
          <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">{field.label}</h3>
          {field.type === 'checkbox' && field.options && (
            <CheckboxGroup
              sectionId={field.id}
              options={field.options}
              selectedValues={painState[field.id] as string[]}
              onChange={(value) => onCheckboxChange(field.id, value)}
            />
          )}
          {field.id === 'r' && (
             <input
                type="text"
                value={painState.site}
                onChange={(e) => onSiteChange(e.target.value)}
                className="mt-2 w-full p-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
                placeholder="Site précis de la douleur..."
            />
          )}
          {field.type === 'radio' && field.options && field.id === 's' && (
            <div className="flex flex-wrap gap-2">
              {field.options.map(option => (
                <label key={option.value} className={`block cursor-pointer px-3 py-1 border rounded-full text-sm ${painState.s === option.value ? 'bg-teal-500 border-teal-500 text-white' : 'bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600'}`}>
                  <input type="radio" name={field.id} value={option.value} checked={painState.s === option.value} onChange={() => onRadioChange(field.id, option.value)} className="sr-only"/>
                  {option.label}
                </label>
              ))}
            </div>
          )}
        </div>
      ))}
       <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700 space-y-4">
            <div>
                <label htmlFor="pain-medicament" className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-1">Médicament (intervention pharmacologique)</label>
                <input type="text" id="pain-medicament" value={painState.medicament} onChange={e => onMedicamentChange(e.target.value)} className="w-full p-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-md" placeholder="Ex: Tylenol 650mg PO"/>
            </div>
            <div>
                 <h3 className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">Interventions non pharmacologiques</h3>
                 <CheckboxGroup
                    sectionId="interventionsNonPharma"
                    options={[ {value: 'Positionnement', label: 'Positionnement'}, {value: 'Application chaud/froid', label: 'Application chaud/froid'}, {value: 'Techniques de distraction', label: 'Techniques de distraction'} ]}
                    selectedValues={painState.interventionsNonPharma}
                    onChange={onNonPharmaChange}
                 />
            </div>
       </div>
    </div>
  );
};

export default PainSection;
