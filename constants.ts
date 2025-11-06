
import type { PainState, MorseScaleState, BradenScaleState, CIWAScaleState, LayoutSettings, Option } from './types';

export const initialPainState: PainState = {
  p: [], q: [], r: [], s: '', t: [], u: [], site: '', medicament: '', interventionsNonPharma: []
};
export const initialMorseState: MorseScaleState = { history: 0, secondaryDiagnosis: 0, ambulatoryAid: 0, ivTherapy: 0, gait: 0, mentalStatus: 0 };
export const initialBradenState: BradenScaleState = { sensoryPerception: 1, moisture: 1, activity: 1, mobility: 1, nutrition: 1, frictionAndShear: 1 };
export const initialCIWAState: CIWAScaleState = { nauseaVomiting: 0, tremor: 0, paroxysmalSweats: 0, anxiety: 0, agitation: 0, tactileDisturbances: 0, auditoryDisturbances: 0, visualDisturbances: 0, headache: 0, orientation: 0 };

export const defaultLayoutSettings: LayoutSettings = {
  fontFamily: 'Helvetica', fontSize: 10, fontWeight: 400, opacity: 100,
  lineHeight: 1.5, positionX: 1.5, positionY: 2.5, textBlockWidth: 15,
  entrySpacing: 2, labelWidth: 10, labelHeight: 5,
};

export const sectionsData: any[] = [
  { id: 'position', title: 'Position / Mobilisation', type: 'checkbox', options: [{ value: 'Au lit', label: 'Au lit' }, { value: 'Au fauteuil', label: 'Au fauteuil' }, { value: 'Mobilisation autonome', label: 'Mobilisation autonome' }, { value: 'Aide à la mobilisation', label: 'Aide à la mobilisation' }] },
  { id: 'etatEveil', title: 'État d\'éveil / Comportement', type: 'radio', options: [{ value: 'Calme', label: 'Calme' }, { value: 'Alerte', label: 'Alerte' }, { value: 'Somnolent', label: 'Somnolent' }, { value: 'Agité', label: 'Agité' }, { value: 'Confus', label: 'Confus' }] },
  { id: 'signesVitaux', title: 'Signes vitaux', type: 'radio', options: [{ value: 'Stables', label: 'Stables' }, { value: 'Instables', label: 'Instables' }] },
  { id: 'signesNeuro', title: 'Signes neurologiques', type: 'radio', options: [{ value: 'Stables', label: 'Stables' }, { value: 'Changements', label: 'Changements' }] },
  {
    id: 'respiratoire', title: 'Système respiratoire', type: 'checkbox',
    options: [{ value: 'Normal', label: 'Normal' }, { value: 'Toux', label: 'Toux' }, { value: 'Dyspnée', label: 'Dyspnée' }, { value: 'Utilisation d’O₂', label: 'Utilisation d’O₂' }],
    hasIntervention: true,
    interventions: [{ value: 'Gestion des sécrétions', label: 'Gestion des sécrétions' }, { value: 'Positionnement', label: 'Positionnement' }]
  },
  {
    id: 'digestif', title: 'Système digestif / Abdomen', type: 'checkbox',
    options: [{ value: 'Normal', label: 'Normal' }, { value: 'Nausées', label: 'Nausées' }, { value: 'Vomissements', label: 'Vomissements' }, { value: 'Constipation', label: 'Constipation' }, { value: 'Diarrhée', label: 'Diarrhée' }],
    hasIntervention: true,
    interventions: [{ value: 'Soins de stomie', label: 'Soins de stomie' }, { value: 'Hydratation', label: 'Hydratation' }]
  },
  {
    id: 'urinaire', title: 'Système urinaire', type: 'checkbox',
    options: [{ value: 'Normal', label: 'Normal' }, { value: 'Incontinence', label: 'Incontinence' }, { value: 'Rétention', label: 'Rétention' }, { value: 'Sonde vésicale', label: 'Sonde vésicale' }],
    hasIntervention: true,
    interventions: [{ value: 'Soins de sonde', label: 'Soins de sonde' }, { value: 'Aide à la toilette', label: 'Aide à la toilette' }]
  },
  {
    id: 'tegumentaire', title: 'Système tégumentaire (Peau)', type: 'checkbox',
    options: [{ value: 'Intègre', label: 'Intègre' }, { value: 'Rougeur', label: 'Rougeur' }, { value: 'Plaie', label: 'Plaie' }, { value: 'Sécheresse', label: 'Sécheresse' }],
    hasIntervention: true,
    interventions: [{ value: 'Soins de plaie', label: 'Soins de plaie' }, { value: 'Application de crème', label: 'Application de crème' }]
  },
  {
    id: 'geriatrie', title: 'Syndromes gériatriques', type: 'checkbox',
    options: [
      { value: 'Délirium', label: 'Délirium' },
      { value: 'Agressivité', label: 'Agressivité' },
      { value: 'Errance', label: 'Errance' },
      { value: 'Risque de chute élevé', label: 'Risque de chute élevé' }
    ]
  },
  {
    id: 'soinsPalliatifs', title: 'Confort et soins palliatifs', type: 'checkbox',
    options: [
      { value: 'Anxiété', label: 'Anxiété' },
      { value: 'Détresse respiratoire', label: 'Détresse respiratoire' },
      { value: 'Encombrement bronchique', label: 'Encombrement bronchique' },
      { value: 'Soins de bouche', label: 'Soins de bouche' }
    ]
  },
];

export const painFieldsData: { id: keyof PainState, label: string, type: 'checkbox' | 'radio' | 'text', options?: Option[] }[] = [
  { id: 'p', label: 'P - Provoqué / Pallié par', type: 'checkbox', options: [{ value: 'Mouvement', label: 'Mouvement' }, { value: 'Repos', label: 'Repos' }, { value: 'Position', label: 'Position' }] },
  { id: 'q', label: 'Q - Qualité / Quantité', type: 'checkbox', options: [{ value: 'Lancinante', label: 'Lancinante' }, { value: 'Brûlure', label: 'Brûlure' }, { value: 'Écrasement', label: 'Écrasement' }] },
  { id: 'r', label: 'R - Région / Irradiation', type: 'checkbox', options: [{ value: 'Localisée', label: 'Localisée' }, { value: 'Irradie', label: 'Irradie' }] },
  { id: 's', label: 'S - Sévérité (échelle 0-10)', type: 'radio', options: Array.from({ length: 11 }, (_, i) => ({ value: i.toString(), label: i.toString() })) },
  { id: 't', label: 'T - Temporel', type: 'checkbox', options: [{ value: 'Constante', label: 'Constante' }, { value: 'Intermittente', label: 'Intermittente' }] },
  { id: 'u', label: 'U - Understanding (Ce que le patient pense)', type: 'checkbox', options: [{ value: 'Inquiétude', label: 'Inquiétude' }, { value: 'Acceptation', label: 'Acceptation' }] },
];
