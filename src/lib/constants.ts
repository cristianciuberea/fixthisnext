import { LevelConfig, FTNLevel } from '../types';

export const LEVEL_CONFIGS: Record<FTNLevel, LevelConfig> = {
  Sales: {
    key: 'Sales',
    label: 'Sales',
    labelRo: 'Vânzări',
    icon: '💰',
    description: 'Câștigarea banilor necesari pentru funcționare',
    index: 1,
    color: 'text-blue-700',
    bgColor: 'bg-blue-50',
    consequence:
      'Fără vânzări stabile, nicio alta problemă nu poate fi rezolvată. Fără venituri, compania dispare.',
    nextActions: [
      'Identifică 3 canale de vânzare rapide pentru primele 30 de zile',
      'Stabilește o țintă clară de vânzări lunare (în bani, nu unități)',
      'Vorbește cu 10 potențiali clienți săptămâna asta',
      'Simplificare: o ofertă principală, clar definită',
      'Sistemează cum convertești potențiali clienți în clienți reali',
    ],
  },
  Profit: {
    key: 'Profit',
    labelRo: 'Profit',
    label: 'Profit',
    icon: '📈',
    description: 'Stabilirea sustenabilității financiare',
    index: 2,
    color: 'text-green-700',
    bgColor: 'bg-green-50',
    consequence:
      'Fără profit, cresc știi cu fiecare vânzare. Orice creștere amplifică stresul financiar, nu stabilitatea.',
    nextActions: [
      'Separă clar banii companiei de cei personali (cont bancar separat)',
      'Calculează marja netă reală (profit / vânzări)',
      'Stabilește o marjă minimă non-negociabilă',
      'Implementează o alocare simplă a banilor (ex: 70% operațional, 20% profit, 10% reinvestire)',
      'Plătești-te pe tine ca fondator cu un salariu regulat',
    ],
  },
  Order: {
    key: 'Order',
    labelRo: 'Ordine',
    label: 'Order',
    icon: '⚙️',
    description: 'Eficiență și scalabilitate în procese',
    index: 3,
    color: 'text-orange-700',
    bgColor: 'bg-orange-50',
    consequence:
      'Fără sisteme și procese, scala îti mărește exponențial complexitatea. Munca ți se amplifică, nu rezultatul.',
    nextActions: [
      'Documentează top 3 procese critice (inclusiv „cum se face vânzarea")',
      'Stabilește cum funcționează afacerea fără tine ca "single point of failure"',
      'Definește 3-5 KPI-uri pentru monitorizare (nu 20)',
      'Antrenează echipa pe procesele documentate',
      'Instituționalizează o rutină săptămânală de review și îmbunătățire',
    ],
  },
  Impact: {
    key: 'Impact',
    labelRo: 'Impact',
    label: 'Impact',
    icon: '🌍',
    description: 'Afacerea face o diferență semnificativă',
    index: 4,
    color: 'text-teal-700',
    bgColor: 'bg-teal-50',
    consequence:
      'Fără impact, echipa și tu voi deveni demotivați. Cândva, va părea că muncești doar pentru bani.',
    nextActions: [
      'Defineaza clar transformarea pe care o aduc clienților tăi',
      'Vorbește cu 5 clienți cei mai fericiți și notează exact ce le-a schimbat',
      'Amplasează misiunea în vizibilitate: în office, site, orice comunicare',
      'Entrena echipa să gândească în „impact", nu doar în „task-uri"',
      'Celebrează și împărtășește success stories ale clienților',
    ],
  },
  Legacy: {
    key: 'Legacy',
    labelRo: 'Moștenire',
    label: 'Legacy',
    icon: '🏛️',
    description: 'Afacerea poate continua fără tine',
    index: 5,
    color: 'text-purple-700',
    bgColor: 'bg-purple-50',
    consequence:
      'Fără legacy, ești trap în afacerea ta. Nici nu o poți vinde, nici nu o poți lăsa în spate fără s-o distruii.',
    nextActions: [
      'Documentează cultura și valorile companiei (pe hârtie, nu doar în cap)',
      'Dezvoltă leadership la nivelul 2 al organizației (cineva care poate lua decizii fără tine)',
      'Planifică succesiunea: cine preia dacă tu vrei să te retrag?',
      'Automatizează deciziile repetitive (cine aproba ce, pe bază de criterii clare)',
      'Creează un sistem de mentorat: tu ții doar 10% din timp direct, 90% îi antrenezi pe alții',
    ],
  },
};

export const LEVEL_ORDER: FTNLevel[] = ['Sales', 'Profit', 'Order', 'Impact', 'Legacy'];

export const SCORE_THRESHOLDS = {
  CRITICAL: 3,
  UNSTABLE: 4,
} as const;

export const CRITICAL_THRESHOLD = 4;

export const YES_NO_OPTIONS = {
  YES: { label: 'Da', value: 1 },
  NO: { label: 'Nu', value: 0 },
} as const;

export const KNOWLEDGE_SOURCES = {
  intuition: { label: 'Intuiție / instinct', value: 'intuition' },
  experience: { label: 'Experiență (personală sau de grup)', value: 'experience' },
  business_metrics: { label: 'Indicatori de business cu date verificate', value: 'business_metrics' },
  historical_knowledge: { label: 'Cunoaștere acumulată în timp', value: 'historical_knowledge' },
  accounting_data: { label: 'Date și documente contabile', value: 'accounting_data' },
} as const;
