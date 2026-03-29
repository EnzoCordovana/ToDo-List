import { useState } from 'react';
import type { Tache, Dossier } from '../../types';
import { ETATS, ETAT_CLASSES, ETAT_TERMINE, COULEUR_CLASSES } from '../../types';
import { useApp } from '../../context/AppContext';

interface TaskProps {
    tache: Tache;
    onFilterDossier?: (id: number) => void;
}

function DossierBadge({ dossier, onClick }: { dossier: Dossier; onClick?: () => void }) {
    const cls = COULEUR_CLASSES[dossier.color] ?? COULEUR_CLASSES['gray'];
    return (
        <span
            onClick={onClick ? (e) => { e.stopPropagation(); onClick(); } : undefined}
            className={`text-xs px-2 py-0.5 rounded border ${cls} ${onClick ? 'cursor-pointer' : ''}`}
        >
            {dossier.title}
        </span>
    );
}

function formatDate(d: string) {
    return new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

const Task: React.FC<TaskProps> = ({ tache, onFilterDossier }) => {
    const { updateTache, deleteTache, getDossiersForTache, data, addTacheDossier, removeTacheDossier } = useApp();
    const [expanded, setExpanded] = useState(false);
    const [editing, setEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(tache.title);
    const [editDesc, setEditDesc] = useState(tache.description);
    const [editDate, setEditDate] = useState(tache.date_echeance);

    const dossiers = getDossiersForTache(tache.id);
    const overdue = new Date(tache.date_echeance) < new Date() && !ETAT_TERMINE.includes(tache.etat);

    function saveEdit() {
        if (editTitle.trim().length < 5) return;
        updateTache(tache.id, {
            title: editTitle.trim(),
            description: editDesc,
            date_echeance: editDate,
        });
        setEditing(false);
    }

    function cancelEdit() {
        setEditTitle(tache.title);
        setEditDesc(tache.description);
        setEditDate(tache.date_echeance);
        setEditing(false);
    }

    return (
        <div className={`bg-white border-l-4 ${overdue ? 'border-l-red-500' : 'border-l-blue-400'} border border-gray-200 rounded mb-2`}>
            <div
                className="flex items-start gap-3 px-4 py-3 cursor-pointer select-none"
                onClick={() => { if (!editing) setExpanded(e => !e); }}
            >
                <select
                    value={tache.etat}
                    onClick={e => e.stopPropagation()}
                    onChange={e => updateTache(tache.id, { etat: e.target.value as typeof tache.etat })}
                    className={`text-xs px-1.5 py-0.5 rounded border-0 cursor-pointer shrink-0 mt-0.5 ${ETAT_CLASSES[tache.etat]}`}
                >
                    {Object.values(ETATS).map(e => (
                        <option key={e} value={e}>{e}</option>
                    ))}
                </select>

                <div className="flex-1">
                    <p className={`text-sm font-medium text-gray-800 ${ETAT_TERMINE.includes(tache.etat) ? 'line-through text-gray-400' : ''}`}>
                        {tache.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className={`text-xs ${overdue ? 'text-red-600 font-semibold' : 'text-gray-500'}`}>
                            {overdue ? 'En retard — ' : ''}{formatDate(tache.date_echeance)}
                        </span>
                        {dossiers.slice(0, 2).map(d => (
                            <DossierBadge key={d.id} dossier={d} onClick={onFilterDossier ? () => onFilterDossier(d.id) : undefined} />
                        ))}
                        {dossiers.length > 2 && !expanded && (
                            <span className="text-xs text-gray-400">+{dossiers.length - 2}</span>
                        )}
                    </div>
                </div>

                <span className="text-gray-400 text-xs shrink-0 mt-1">{expanded ? '[fermer]' : '[ouvrir]'}</span>
            </div>

            {expanded && (
                <div className="px-4 pb-4 border-t border-gray-100">
                    {editing ? (
                        <div className="space-y-2 pt-3" onClick={e => e.stopPropagation()}>
                            <div>
                                <label className="text-xs text-gray-500 block mb-0.5">Titre (min. 5 car.)</label>
                                <input
                                    className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                                    value={editTitle}
                                    onChange={e => setEditTitle(e.target.value)}
                                />
                                {editTitle.trim().length < 5 && (
                                    <p className="text-xs text-red-500">5 caracteres minimum</p>
                                )}
                            </div>
                            <div>
                                <label className="text-xs text-gray-500 block mb-0.5">Description</label>
                                <textarea
                                    className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                                    rows={2}
                                    value={editDesc}
                                    onChange={e => setEditDesc(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="text-xs text-gray-500 block mb-0.5">Echeance</label>
                                <input
                                    type="date"
                                    className="border border-gray-300 rounded px-2 py-1 text-sm"
                                    value={editDate}
                                    onChange={e => setEditDate(e.target.value)}
                                />
                            </div>
                            <div className="flex gap-2 pt-1">
                                <button onClick={saveEdit} className="px-3 py-1 bg-blue-600 text-white rounded text-xs cursor-pointer hover:bg-blue-700">Sauvegarder</button>
                                <button onClick={cancelEdit} className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs cursor-pointer hover:bg-gray-200">Annuler</button>
                            </div>
                        </div>
                    ) : (
                        <div className="pt-3 space-y-2">
                            {tache.description && (
                                <p className="text-sm text-gray-600">{tache.description}</p>
                            )}
                            <div className="flex flex-wrap gap-1">
                                {dossiers.map(d => (
                                    <DossierBadge key={d.id} dossier={d} onClick={onFilterDossier ? () => onFilterDossier(d.id) : undefined} />
                                ))}
                            </div>
                            {tache.equipiers && tache.equipiers.length > 0 && (
                                <div className="flex gap-1 flex-wrap">
                                    <span className="text-xs text-gray-500">Equipiers :</span>
                                    {tache.equipiers.map((eq, i) => (
                                        <span key={i} className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded border border-gray-300">
                                            {eq.name}
                                        </span>
                                    ))}
                                </div>
                            )}
                            <p className="text-xs text-gray-400">Creee le {formatDate(tache.date_creation)}</p>
                            <AddDossierSelect
                                tacheId={tache.id}
                                assignedIds={dossiers.map(d => d.id)}
                                allDossiers={data.dossiers}
                                onAdd={addTacheDossier}
                                onRemove={removeTacheDossier}
                            />
                            <div className="flex gap-2 pt-1">
                                <button
                                    onClick={e => { e.stopPropagation(); setEditing(true); }}
                                    className="px-3 py-1 text-xs border border-blue-300 text-blue-600 rounded cursor-pointer hover:bg-blue-50"
                                >
                                    Modifier
                                </button>
                                <button
                                    onClick={e => { e.stopPropagation(); deleteTache(tache.id); }}
                                    className="px-3 py-1 text-xs border border-red-300 text-red-600 rounded cursor-pointer hover:bg-red-50"
                                >
                                    Supprimer
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

function AddDossierSelect({ tacheId, assignedIds, allDossiers, onAdd, onRemove }: {
    tacheId: number;
    assignedIds: number[];
    allDossiers: Dossier[];
    onAdd: (t: number, d: number) => void;
    onRemove: (t: number, d: number) => void;
}) {
    const unassigned = allDossiers.filter(d => !assignedIds.includes(d.id));
    return (
        <div className="flex items-center gap-2 flex-wrap">
            {assignedIds.length > 0 && (
                <select
                    defaultValue=""
                    onChange={e => { if (e.target.value) { onRemove(tacheId, +e.target.value); e.target.value = ''; } }}
                    className="text-xs border border-gray-300 rounded px-1 py-0.5 cursor-pointer"
                >
                    <option value="">Retirer un dossier</option>
                    {allDossiers.filter(d => assignedIds.includes(d.id)).map(d => (
                        <option key={d.id} value={d.id}>{d.title}</option>
                    ))}
                </select>
            )}
            {unassigned.length > 0 && (
                <select
                    defaultValue=""
                    onChange={e => { if (e.target.value) { onAdd(tacheId, +e.target.value); e.target.value = ''; } }}
                    className="text-xs border border-gray-300 rounded px-1 py-0.5 cursor-pointer"
                >
                    <option value="">Ajouter un dossier</option>
                    {unassigned.map(d => (
                        <option key={d.id} value={d.id}>{d.title}</option>
                    ))}
                </select>
            )}
        </div>
    );
}

export default Task;
