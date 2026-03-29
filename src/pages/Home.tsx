import { useState } from 'react';
import Layout from '../components/layout/Layout';
import FilterBar from '../components/FilterBar';
import Task from '../components/Task/Task';
import Folder from '../components/Folder/Folder';
import TaskForm from '../components/Modal/TaskForm';
import FolderForm from '../components/Modal/FolderForm';
import ConfirmReset from '../components/Modal/ConfirmReset';
import { useApp } from '../context/AppContext';
import { ETAT_TERMINE } from '../types';
import type { Tache } from '../types';

const ONE_WEEK_MS = 7 * 24 * 60 * 60 * 1000;

const Home: React.FC = () => {
    const {
        data, vue, filters, sortKey, sortDir,
        setFilterDossier,
        resetToDefault, exportData, importData,
    } = useApp();

    const [showTaskForm, setShowTaskForm] = useState(false);
    const [showFolderForm, setShowFolderForm] = useState(false);
    const [showResetConfirm, setShowResetConfirm] = useState(false);

    function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => {
            try {
                const parsed = JSON.parse(ev.target?.result as string);
                importData(parsed);
            } catch {
                alert('Fichier JSON invalide');
            }
        };
        reader.readAsText(file);
        e.target.value = '';
    }

    const now = Date.now();
    const visibleTaches = data.taches
        .filter((t: Tache) => {
            const echeance = new Date(t.date_echeance).getTime();
            if (ETAT_TERMINE.includes(t.etat) && (now - echeance) > ONE_WEEK_MS) return false;

            if (filters.enCoursSeulement && ETAT_TERMINE.includes(t.etat)) return false;

            if (filters.etat !== null && t.etat !== filters.etat) return false;

            if (filters.dossierId !== null) {
                const tacheDossierIds = data.relations.filter(r => r.tache === t.id).map(r => r.dossier);
                if (!tacheDossierIds.includes(filters.dossierId)) return false;
            }

            return true;
        })
        .sort((a: Tache, b: Tache) => {
            let cmp = 0;
            if (sortKey === 'title') {
                cmp = a.title.localeCompare(b.title, 'fr');
            } else {
                cmp = new Date(a[sortKey]).getTime() - new Date(b[sortKey]).getTime();
            }
            return sortDir === 'asc' ? cmp : -cmp;
        });

    return (
        <Layout
            onAddTache={() => setShowTaskForm(true)}
            onAddDossier={() => setShowFolderForm(true)}
            onOpenResetConfirm={() => setShowResetConfirm(true)}
            onImport={handleImport}
            onExport={exportData}
        >
            {vue === 'taches' ? (
                <>
                    <FilterBar />
                    <div className="max-w-2xl mx-auto px-4 py-6">
                        <p className="text-sm text-gray-500 mb-3">{visibleTaches.length} tache{visibleTaches.length > 1 ? 's' : ''} affichee{visibleTaches.length > 1 ? 's' : ''}</p>
                        {visibleTaches.length === 0 ? (
                            <p className="text-center text-gray-400 py-12">
                                Aucune tache a afficher.
                            </p>
                        ) : (
                            visibleTaches.map(tache => (
                                <Task
                                    key={tache.id}
                                    tache={tache}
                                    onFilterDossier={setFilterDossier}
                                />
                            ))
                        )}
                    </div>
                </>
            ) : (
                <div className="max-w-4xl mx-auto px-4 py-6">
                    <p className="text-sm text-gray-500 mb-3">{data.dossiers.length} dossier{data.dossiers.length > 1 ? 's' : ''}</p>
                    {data.dossiers.length === 0 ? (
                        <p className="text-center text-gray-400 py-12">
                            Aucun dossier. Utilisez le bouton en bas pour en creer un.
                        </p>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {data.dossiers.map(dossier => (
                                <Folder key={dossier.id} dossier={dossier} />
                            ))}
                        </div>
                    )}
                </div>
            )}

            {showTaskForm && <TaskForm onClose={() => setShowTaskForm(false)} />}
            {showFolderForm && <FolderForm onClose={() => setShowFolderForm(false)} />}
            {showResetConfirm && (
                <ConfirmReset
                    onConfirm={resetToDefault}
                    onClose={() => setShowResetConfirm(false)}
                />
            )}
        </Layout>
    );
};

export default Home;
