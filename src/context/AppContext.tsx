import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { AppData, Tache, Dossier, Relation, EtatTask, SortKey, SortDir } from '../types';
import defaultData from '../data/v1.json';

const STORAGE_KEY = 'todo_backup';

function loadData(): AppData {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            return JSON.parse(saved) as AppData;
        } catch {
            return defaultData as AppData;
        }
    }
    return defaultData as AppData;
}

interface Filters {
    dossierId: number | null;
    etat: EtatTask | null;
    enCoursSeulement: boolean;
}

interface AppContextType {
    data: AppData;
    vue: 'taches' | 'dossiers';
    setVue: (v: 'taches' | 'dossiers') => void;
    filters: Filters;
    sortKey: SortKey;
    sortDir: SortDir;
    setSortKey: (k: SortKey) => void;
    setSortDir: (d: SortDir) => void;
    setFilterDossier: (id: number | null) => void;
    setFilterEtat: (etat: EtatTask | null) => void;
    toggleEnCours: () => void;
    resetFilters: () => void;
    addTache: (t: Omit<Tache, 'id' | 'date_creation'>) => void;
    updateTache: (id: number, patch: Partial<Tache>) => void;
    deleteTache: (id: number) => void;
    addTacheDossier: (tacheId: number, dossierId: number) => void;
    removeTacheDossier: (tacheId: number, dossierId: number) => void;
    addDossier: (d: Omit<Dossier, 'id'>) => void;
    updateDossier: (id: number, patch: Partial<Dossier>) => void;
    deleteDossier: (id: number) => void;
    getDossiersForTache: (tacheId: number) => Dossier[];
    resetToDefault: () => void;
    exportData: () => void;
    importData: (data: AppData) => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
    const [data, setData] = useState<AppData>(loadData);
    const [vue, setVue] = useState<'taches' | 'dossiers'>('taches');
    const [filters, setFilters] = useState<Filters>({
        dossierId: null,
        etat: null,
        enCoursSeulement: true,
    });
    const [sortKey, setSortKey] = useState<SortKey>('date_echeance');
    const [sortDir, setSortDir] = useState<SortDir>('desc');

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }, [data]);

    const nextId = (items: { id: number }[]) =>
        items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;

    function setFilterDossier(id: number | null) {
        setFilters(f => ({ ...f, dossierId: f.dossierId === id ? null : id }));
    }

    function setFilterEtat(etat: EtatTask | null) {
        setFilters(f => ({ ...f, etat: f.etat === etat ? null : etat }));
    }

    function toggleEnCours() {
        setFilters(f => ({ ...f, enCoursSeulement: !f.enCoursSeulement, etat: null }));
    }

    function resetFilters() {
        setFilters({ dossierId: null, etat: null, enCoursSeulement: true });
    }

    function addTache(t: Omit<Tache, 'id' | 'date_creation'>) {
        const newTache: Tache = {
            ...t,
            id: nextId(data.taches),
            date_creation: new Date().toISOString().split('T')[0],
        };
        setData(d => ({ ...d, taches: [...d.taches, newTache] }));
    }

    function updateTache(id: number, patch: Partial<Tache>) {
        setData(d => ({
            ...d,
            taches: d.taches.map(t => t.id === id ? { ...t, ...patch } : t),
        }));
    }

    function deleteTache(id: number) {
        setData(d => ({
            ...d,
            taches: d.taches.filter(t => t.id !== id),
            relations: d.relations.filter(r => r.tache !== id),
        }));
    }

    function addTacheDossier(tacheId: number, dossierId: number) {
        if (data.relations.some(r => r.tache === tacheId && r.dossier === dossierId)) return;
        const rel: Relation = { tache: tacheId, dossier: dossierId };
        setData(d => ({ ...d, relations: [...d.relations, rel] }));
    }

    function removeTacheDossier(tacheId: number, dossierId: number) {
        setData(d => ({
            ...d,
            relations: d.relations.filter(r => !(r.tache === tacheId && r.dossier === dossierId)),
        }));
    }

    function addDossier(d: Omit<Dossier, 'id'>) {
        const newDossier: Dossier = { ...d, id: nextId(data.dossiers) };
        setData(prev => ({ ...prev, dossiers: [...prev.dossiers, newDossier] }));
    }

    function updateDossier(id: number, patch: Partial<Dossier>) {
        setData(d => ({
            ...d,
            dossiers: d.dossiers.map(dos => dos.id === id ? { ...dos, ...patch } : dos),
        }));
    }

    function deleteDossier(id: number) {
        setData(d => ({
            ...d,
            dossiers: d.dossiers.filter(dos => dos.id !== id),
            relations: d.relations.filter(r => r.dossier !== id),
        }));
    }

    function getDossiersForTache(tacheId: number): Dossier[] {
        const ids = data.relations.filter(r => r.tache === tacheId).map(r => r.dossier);
        return data.dossiers.filter(d => ids.includes(d.id));
    }

    function resetToDefault() {
        localStorage.removeItem(STORAGE_KEY);
        setData(defaultData as AppData);
        resetFilters();
    }

    function exportData() {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'todo_backup.json';
        a.click();
        URL.revokeObjectURL(url);
    }

    function importData(newData: AppData) {
        setData(newData);
    }

    return (
        <AppContext.Provider value={{
            data, vue, setVue,
            filters, sortKey, sortDir, setSortKey, setSortDir,
            setFilterDossier, setFilterEtat, toggleEnCours, resetFilters,
            addTache, updateTache, deleteTache,
            addTacheDossier, removeTacheDossier,
            addDossier, updateDossier, deleteDossier,
            getDossiersForTache,
            resetToDefault, exportData, importData,
        }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error('useApp must be used within AppProvider');
    return ctx;
}
