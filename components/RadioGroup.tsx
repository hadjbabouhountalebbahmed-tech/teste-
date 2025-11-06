
import React from 'react';
import type { Option } from '../types';

interface RadioGroupProps {
  name: string;
  options: Option[];
  selectedValue: string;
  onChange: (value: string) => void;
}

const RadioGroup: React.FC<RadioGroupProps> = ({ name, options, selectedValue, onChange }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <label key={option.value} className={`block cursor-pointer px-3 py-1.5 border rounded-full text-sm font-medium transition-colors ${selectedValue === option.value ? 'bg-teal-500 border-teal-500 text-white' : 'bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600'}`}>
          <input
            type="radio"
            name={name}
            value={option.value}
            checked={selectedValue === option.value}
            onChange={() => onChange(option.value)}
            className="sr-only" // Hide the actual radio button
          />
          {option.label}
        </label>
      ))}
    </div>
  );
};

export default RadioGroup;
