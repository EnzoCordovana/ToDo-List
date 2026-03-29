export const ETATS = {
    NOUVEAU: 'Nouveau',
    EN_COURS: 'En cours',
    REUSSI: 'Réussi',
    EN_ATTENTE: 'En attente',
    ABANDONNE: 'Abandonné',
} as const;

export type EtatTask = typeof ETATS[keyof typeof ETATS];

export const ETAT_TERMINE: EtatTask[] = [
    ETATS.REUSSI,
    ETATS.ABANDONNE,
];

export const COULEURS = [
    'red', 'orange', 'yellow', 'green', 'teal',
    'blue', 'indigo', 'purple', 'pink', 'gray',
] as const;

export type Couleur = typeof COULEURS[number];

export const COULEUR_CLASSES: Record<string, string> = {
    red:    'bg-red-200 text-red-800 border-red-300',
    orange: 'bg-orange-200 text-orange-800 border-orange-300',
    yellow: 'bg-yellow-200 text-yellow-800 border-yellow-300',
    green:  'bg-green-200 text-green-800 border-green-300',
    teal:   'bg-teal-200 text-teal-800 border-teal-300',
    blue:   'bg-blue-200 text-blue-800 border-blue-300',
    indigo: 'bg-indigo-200 text-indigo-800 border-indigo-300',
    purple: 'bg-purple-200 text-purple-800 border-purple-300',
    pink:   'bg-pink-200 text-pink-800 border-pink-300',
    gray:   'bg-gray-200 text-gray-800 border-gray-300',
    bluesky:'bg-sky-200 text-sky-800 border-sky-300',
};

export const ETAT_CLASSES: Record<string, string> = {
    'Nouveau':    'bg-blue-100 text-blue-700',
    'En cours':   'bg-yellow-100 text-yellow-700',
    'Réussi':     'bg-green-100 text-green-700',
    'En attente': 'bg-gray-100 text-gray-600',
    'Abandonné':  'bg-red-100 text-red-600',
};

export interface Equipier {
    name: string;
}

export interface Tache {
    id: number;
    title: string;
    description: string;
    date_creation: string;
    date_echeance: string;
    etat: EtatTask;
    equipiers: Equipier[];
}

export interface Dossier {
    id: number;
    title: string;
    description: string;
    color: string;
    icon: string;
    type?: string;
}

export interface Relation {
    tache: number;
    dossier: number;
}

export interface AppData {
    taches: Tache[];
    dossiers: Dossier[];
    relations: Relation[];
}

export type SortKey = 'date_creation' | 'date_echeance' | 'title';
export type SortDir = 'asc' | 'desc';
