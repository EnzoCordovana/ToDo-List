import { useState } from 'react';
import type { Dossier } from '../../types';
import { COULEURS, COULEUR_CLASSES } from '../../types';
import { useApp } from '../../context/AppContext';

interface FolderProps {
    dossier: Dossier;
}

const Folder: React.FC<FolderProps> = ({ dossier }) => {
    const { updateDossier, deleteDossier, data } = useApp();
    const [editing, setEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(dossier.title);
    const [editDesc, setEditDesc] = useState(dossier.description);
    const [editColor, setEditColor] = useState(dossier.color);

    const taskCount = data.relations.filter(r => r.dossier === dossier.id).length;
    const colorCls = COULEUR_CLASSES[dossier.color] ?? COULEUR_CLASSES['gray'];

    function save() {
        if (editTitle.trim().length < 3) return;
        updateDossier(dossier.id, { title: editTitle.trim(), description: editDesc, color: editColor });
        setEditing(false);
    }

    function cancel() {
        setEditTitle(dossier.title);
        setEditDesc(dossier.description);
        setEditColor(dossier.color);
        setEditing(false);
    }

    return (
        <div className="bg-white border border-gray-200 rounded p-4">
            <div className={`w-full h-2 rounded mb-3 ${colorCls.split(' ')[0]}`}></div>

            {editing ? (
                <div className="space-y-2">
                    <div>
                        <label className="text-xs text-gray-500 block mb-0.5">Intitule (min. 3 car.)</label>
                        <input
                            className="w-full border border-gray-300 rounded px-2 py-1 text-sm"
                            value={editTitle}
                            onChange={e => setEditTitle(e.target.value)}
                        />
                        {editTitle.trim().length < 3 && (
                            <p className="text-xs text-red-500">3 caracteres minimum</p>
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
                        <label className="text-xs text-gray-500 block mb-1">Couleur</label>
                        <div className="flex gap-1 flex-wrap">
                            {COULEURS.map(c => (
                                <button
                                    key={c}
                                    onClick={() => setEditColor(c)}
                                    className={`w-6 h-6 rounded-full border-2 cursor-pointer ${COULEUR_CLASSES[c].split(' ')[0]} ${editColor === c ? 'border-gray-900' : 'border-transparent'}`}
                                />
                            ))}
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button onClick={save} className="px-3 py-1 bg-blue-600 text-white rounded text-xs cursor-pointer hover:bg-blue-700">Sauvegarder</button>
                        <button onClick={cancel} className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-xs cursor-pointer hover:bg-gray-200">Annuler</button>
                    </div>
                </div>
            ) : (
                <>
                    <div className="flex items-start justify-between mb-1">
                        <p className="font-semibold text-gray-800">{dossier.title}</p>
                        <span className="text-xs text-gray-400 ml-2 shrink-0">{taskCount} tache{taskCount > 1 ? 's' : ''}</span>
                    </div>
                    {dossier.description && (
                        <p className="text-xs text-gray-500 mb-2">{dossier.description}</p>
                    )}
                    <div className="flex gap-2 mt-3">
                        <button
                            onClick={() => setEditing(true)}
                            className="text-xs px-2 py-0.5 border border-blue-300 text-blue-600 rounded cursor-pointer hover:bg-blue-50"
                        >
                            Modifier
                        </button>
                        <button
                            onClick={() => deleteDossier(dossier.id)}
                            className="text-xs px-2 py-0.5 border border-red-300 text-red-600 rounded cursor-pointer hover:bg-red-50"
                        >
                            Supprimer
                        </button>
                    </div>
                </>
            )}
        </div>
    );
};

export default Folder;
