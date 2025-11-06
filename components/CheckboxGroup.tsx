
import React from 'react';
import type { Option } from '../types';

interface CheckboxGroupProps {
  sectionId: string;
  options: Option[];
  selectedValues: string[];
  onChange: (value: string) => void;
}

const CheckboxGroup: React.FC<CheckboxGroupProps> = ({ sectionId, options, selectedValues, onChange }) => {
  return (
    <div className="space-y-2">
      {options.map((option) => (
        <label key={`${sectionId}-${option.value}`} className="flex items-center space-x-3 cursor-pointer">
          <input
            type="checkbox"
            name={sectionId}
            value={option.value}
            checked={selectedValues.includes(option.value)}
            onChange={() => onChange(option.value)}
            className="h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
          />
          <span className="text-slate-700 dark:text-slate-300">{option.label}</span>
        </label>
      ))}
    </div>
  );
};

export default CheckboxGroup;
