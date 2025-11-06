
import React, { useState } from 'react';
import type { FormState } from '../types';

interface QuickScenariosProps {
  onScenarioSelect: (scenarioState: Partial<FormState>) => void;
}

const scenarios: Record<string, Partial<FormState>> = {
  'Chute': {
    particularites: 'Patient a chuté dans la chambre. Pas de blessure apparente. SV stables. Médecin avisé.',
    morse: { history: 25, secondaryDiagnosis: 15, ambulatoryAid: 15, ivTherapy: 0, gait: 20, mentalStatus: 15 }
  },
  'Post-op': {
    admissionCheckboxes: ["Patient admis de l'urgence."],
    signesVitaux: 'Stables',
    douleur: { ...{p:[],q:[],r:[],s:'',t:[],u:[],site:'',medicament:'',interventionsNonPharma:[]}, s: '7', medicament: 'Dilaudid 1mg IV PRN' },
    tegumentaire: ['Plaie'],
    tegumentaire_interventions: ['Soins de plaie'],
  },
  'Fin de vie': {
    soinsPalliatifs: ['Détresse respiratoire', 'Encombrement bronchique', 'Anxiété'],
    soinsPalliatifs_autres: 'Famille présente au chevet. Administration de morphine pour confort.',
    etatEveil: 'Somnolent',
  }
};

const QuickScenarios: React.FC<QuickScenariosProps> = ({ onScenarioSelect }) => {
  const [isOpen, setIsOpen] = useState(true);
  
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 overflow-hidden">
        <button onClick={() => setIsOpen(!isOpen)} className="w-full flex justify-between items-center p-4 text-left font-bold text-slate-700 dark:text-slate-300">
            Scénarios Rapides
            <svg className={`w-6 h-6 transform transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
        </button>
        {isOpen && (
            <div className="p-4 border-t border-slate-200 dark:border-slate-700">
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">Charge un ensemble de données prédéfinies. Le genre et le quart de travail seront conservés.</p>
                <div className="flex flex-wrap gap-2">
                    {Object.keys(scenarios).map(name => (
                    <button
                        key={name}
                        onClick={() => onScenarioSelect(scenarios[name])}
                        className="px-3 py-1.5 bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300 text-sm font-medium rounded-full hover:bg-teal-200 dark:hover:bg-teal-900 transition-colors"
                    >
                        {name}
                    </button>
                    ))}
                </div>
            </div>
        )}
    </div>
  );
};

export default QuickScenarios;
