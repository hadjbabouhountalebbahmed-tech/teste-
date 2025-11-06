
import React from 'react';
import type { LayoutSettings } from '../types';

interface PdfLayoutSettingsProps {
    layoutSettings: LayoutSettings;
    onLayoutChange: (settings: LayoutSettings) => void;
    onDownloadPdf: () => void;
    onPrintPdf: () => void;
    onGenerateLabelPdf: () => void;
    onGenerateZplLabel: () => void;
    onImageUpload: (event: React.ChangeEvent<HTMLInputElement>) => void;
    onRemoveImage: () => void;
    backgroundImageFileName: string | null;
    noteIsEmpty: boolean;
    backgroundImageIsEmpty: boolean;
}

const SettingInput: React.FC<{label: string; id: keyof LayoutSettings; value: number | string; onChange: (id: keyof LayoutSettings, value: any) => void; type?: string; min?: number; max?: number; step?: number, unit?: string}> = 
({ label, id, value, onChange, type = 'number', min, max, step, unit }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-slate-600 dark:text-slate-400">{label}</label>
        <div className="flex items-center">
            <input
                type={type}
                id={id}
                value={value}
                min={min}
                max={max}
                step={step}
                onChange={e => onChange(id, type === 'number' ? parseFloat(e.target.value) : e.target.value)}
                className="mt-1 w-full p-1.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 rounded-md"
            />
            {unit && <span className="ml-2 text-sm text-slate-500 dark:text-slate-400">{unit}</span>}
        </div>
    </div>
);


const PdfLayoutSettings: React.FC<PdfLayoutSettingsProps> = (props) => {
    const {
        layoutSettings, onLayoutChange, onDownloadPdf, onPrintPdf, onGenerateLabelPdf, onGenerateZplLabel,
        onImageUpload, onRemoveImage, backgroundImageFileName, noteIsEmpty, backgroundImageIsEmpty
    } = props;
    
    const handleChange = (id: keyof LayoutSettings, value: any) => {
        onLayoutChange({ ...layoutSettings, [id]: value });
    };

    return (
        <div className="p-4 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700 space-y-6 sticky top-8">
            <div>
                <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 mb-3">Arrière-plan</h3>
                 <input type="file" id="imageUpload" accept="image/*" onChange={onImageUpload} className="hidden" />
                <button onClick={() => document.getElementById('imageUpload')?.click()} className="w-full text-sm text-center py-2 px-4 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 rounded-md">
                    Charger une image
                </button>
                {backgroundImageFileName && (
                    <div className="mt-2 text-xs text-slate-500 dark:text-slate-400 flex justify-between items-center">
                        <span>{backgroundImageFileName}</span>
                        <button onClick={onRemoveImage} className="text-red-500 hover:text-red-700">&times;</button>
                    </div>
                )}
            </div>
            <div>
                <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 mb-3">Mise en page PDF</h3>
                <div className="grid grid-cols-2 gap-4">
                    <SettingInput label="Police" id="fontFamily" value={layoutSettings.fontFamily} onChange={handleChange} type="text"/>
                    <SettingInput label="Taille (pt)" id="fontSize" value={layoutSettings.fontSize} onChange={handleChange} min={6} max={24} />
                    <SettingInput label="Graisse" id="fontWeight" value={layoutSettings.fontWeight} onChange={handleChange} min={100} max={900} step={100} />
                    <SettingInput label="Opacité (%)" id="opacity" value={layoutSettings.opacity} onChange={handleChange} min={0} max={100} />
                    <SettingInput label="Interligne" id="lineHeight" value={layoutSettings.lineHeight} onChange={handleChange} min={1} max={3} step={0.1}/>
                    <SettingInput label="Espacement" id="entrySpacing" value={layoutSettings.entrySpacing} onChange={handleChange} unit="pt"/>
                    <SettingInput label="Pos X (cm)" id="positionX" value={layoutSettings.positionX} onChange={handleChange} step={0.1}/>
                    <SettingInput label="Pos Y (cm)" id="positionY" value={layoutSettings.positionY} onChange={handleChange} step={0.1}/>
                    <SettingInput label="Largeur texte (cm)" id="textBlockWidth" value={layoutSettings.textBlockWidth} onChange={handleChange} step={0.1}/>
                </div>
            </div>
             <div>
                <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 mb-3">Mise en page Étiquette</h3>
                <div className="grid grid-cols-2 gap-4">
                     <SettingInput label="Largeur (cm)" id="labelWidth" value={layoutSettings.labelWidth} onChange={handleChange} step={0.1}/>
                     <SettingInput label="Hauteur (cm)" id="labelHeight" value={layoutSettings.labelHeight} onChange={handleChange} step={0.1}/>
                </div>
            </div>
            <div>
                <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 mb-3">Actions</h3>
                 <div className="space-y-2">
                    <button onClick={onDownloadPdf} disabled={noteIsEmpty && backgroundImageIsEmpty} className="w-full py-2 px-4 bg-teal-600 text-white font-semibold rounded-md disabled:bg-slate-400 hover:bg-teal-700">Télécharger PDF</button>
                    <button onClick={onPrintPdf} disabled={noteIsEmpty && backgroundImageIsEmpty} className="w-full py-2 px-4 bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300 font-semibold rounded-md disabled:opacity-50 hover:bg-teal-200">Imprimer PDF</button>
                    <button onClick={onGenerateLabelPdf} disabled={noteIsEmpty} className="w-full py-2 px-4 bg-slate-100 dark:bg-slate-700 rounded-md disabled:opacity-50">Imprimer Étiquette</button>
                    <button onClick={onGenerateZplLabel} className="w-full py-2 px-4 bg-slate-100 dark:bg-slate-700 rounded-md">Générer Étiquette ZPL</button>
                </div>
            </div>
        </div>
    );
};

export default PdfLayoutSettings;
