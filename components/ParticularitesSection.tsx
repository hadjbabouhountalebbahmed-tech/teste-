
import React from 'react';

interface ParticularitesSectionProps {
  value: string;
  onChange: (value: string) => void;
}

const ParticularitesSection: React.FC<ParticularitesSectionProps> = ({ value, onChange }) => {
  return (
    <div>
      <label htmlFor="particularites" className="block text-sm font-medium text-slate-600 dark:text-slate-400 mb-2">
        Décrivez tout événement notable, discussion avec la famille, consultation, ou autre particularité du quart de travail.
      </label>
      <textarea
        id="particularites"
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full p-2 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-md focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors"
        placeholder="Ex: Famille avisée de la situation, consultation en physio, plainte du patient..."
      />
    </div>
  );
};

export default ParticularitesSection;
