
export interface Option {
  value: string;
  label: string;
}

export interface PainState {
  p: string[];
  q: string[];
  r: string[];
  s: string;
  t: string[];
  u: string[];
  site: string;
  medicament: string;
  interventionsNonPharma: string[];
}

export interface MorseScaleState {
  history: number;
  secondaryDiagnosis: number;
  ambulatoryAid: number;
  ivTherapy: number;
  gait: number;
  mentalStatus: number;
}

export interface BradenScaleState {
  sensoryPerception: number;
  moisture: number;
  activity: number;
  mobility: number;
  nutrition: number;
  frictionAndShear: number;
}

export interface CIWAScaleState {
  nauseaVomiting: number;
  tremor: number;
  paroxysmalSweats: number;
  anxiety: number;
  agitation: number;
  tactileDisturbances: number;
  auditoryDisturbances: number;
  visualDisturbances: number;
  headache: number;
  orientation: number;
}

export interface FormState {
  quart: string;
  gender: string;
  admissionCheckboxes: string[];
  orientation: string[];
  autonomie: string;
  effetsPersonnels: string;
  accesVeineux: boolean;
  accesVeineux_gauge: string;
  accesVeineux_site: string;
  piccLine: boolean;
  piccLine_site: string;
  drains: string[];
  sondes: string[];
  position: string[];
  etatEveil: string;
  signesVitaux: string;
  signesNeuro: string;
  respiratoire: string[];
  respiratoire_medicament: string;
  respiratoire_interventions: string[];
  respiratoire_o2_litres: string;
  digestif: string[];
  digestif_medicament: string;
  digestif_interventions: string[];
  urinaire: string[];
  urinaire_medicament: string;
  urinaire_interventions: string[];
  tegumentaire: string[];
  tegumentaire_medicament: string;
  tegumentaire_interventions: string[];
  geriatrie: string[];
  soinsPalliatifs: string[];
  soinsPalliatifs_autres: string;
  douleur: PainState;
  morse: MorseScaleState;
  braden: BradenScaleState;
  ciwa: CIWAScaleState;
  observations: string[];
  visites: string;
  particularites: string;
}

export interface NoteEntry {
  id: string;
  timestamp: string;
  content: string;
}

export interface PatientState {
  formState: FormState;
  noteEntries: NoteEntry[];
}

export interface SavedState {
  formState: FormState;
  noteEntries: NoteEntry[];
}

export interface LayoutSettings {
    fontFamily: string;
    fontSize: number;
    fontWeight: number;
    opacity: number;
    lineHeight: number;
    positionX: number;
    positionY: number;
    textBlockWidth: number;
    entrySpacing: number;
    labelWidth: number;
    labelHeight: number;
}
