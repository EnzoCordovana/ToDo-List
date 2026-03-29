import { useState } from 'react';
import { ETATS, type EtatTask } from '../../types';
import { useApp } from '../../context/AppContext';
import Modal from './Modal';

interface TaskFormProps {
    onClose: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onClose }) => {
    const { addTache, data, addTacheDossier } = useApp();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dateEcheance, setDateEcheance] = useState('');
    const [etat, setEtat] = useState<EtatTask>(ETATS.NOUVEAU);
    const [equipiers, setEquipiers] = useState('');
    const [selectedDossiers, setSelectedDossiers] = useState<number[]>([]);
    const [errors, setErrors] = useState<Record<string, string>>({});

    function toggleDossier(id: number) {
        setSelectedDossiers(prev =>
            prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id]
        );
    }

    function submit(e: React.FormEvent) {
        e.preventDefault();
        const errs: Record<string, string> = {};
        if (title.trim().length < 5) errs.title = 'Minimum 5 caracteres';
        if (!dateEcheance) errs.date = 'Date obligatoire';
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }

        const equipiersList = equipiers
            .split(',')
            .map(s => s.trim())
            .filter(s => s.length > 0)
            .map(name => ({ name }));

        const newId = data.taches.length > 0 ? Math.max(...data.taches.map(t => t.id)) + 1 : 1;
        addTache({ title: title.trim(), description, date_echeance: dateEcheance, etat, equipiers: equipiersList });
        selectedDossiers.forEach(dossierId => addTacheDossier(newId, dossierId));
        onClose();
    }

    return (
        <Modal title="Nouvelle tache" onClose={onClose}>
            <form onSubmit={submit} className="space-y-3">
                <div>
                    <label className="text-xs text-gray-500 block mb-0.5">Titre *</label>
                    <input
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        placeholder="Titre de la tache (min. 5 car.)"
                    />
                    {errors.title && <p className="text-xs text-red-500 mt-0.5">{errors.title}</p>}
                </div>

                <div>
                    <label className="text-xs text-gray-500 block mb-0.5">Description</label>
                    <textarea
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                        rows={2}
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        placeholder="Description (optionnelle)"
                    />
                </div>

                <div className="flex gap-3">
                    <div className="flex-1">
                        <label className="text-xs text-gray-500 block mb-0.5">Echeance *</label>
                        <input
                            type="date"
                            className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                            value={dateEcheance}
                            onChange={e => setDateEcheance(e.target.value)}
                        />
                        {errors.date && <p className="text-xs text-red-500 mt-0.5">{errors.date}</p>}
                    </div>
                    <div>
                        <label className="text-xs text-gray-500 block mb-0.5">Statut</label>
                        <select
                            className="border border-gray-300 rounded px-3 py-2 text-sm"
                            value={etat}
                            onChange={e => setEtat(e.target.value as EtatTask)}
                        >
                            {Object.values(ETATS).map(e => (
                                <option key={e} value={e}>{e}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div>
                    <label className="text-xs text-gray-500 block mb-0.5">Equipiers (separes par virgule)</label>
                    <input
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                        value={equipiers}
                        onChange={e => setEquipiers(e.target.value)}
                        placeholder="Paul, Alice, Bob"
                    />
                </div>

                {data.dossiers.length > 0 && (
                    <div>
                        <label className="text-xs text-gray-500 block mb-1">Dossiers</label>
                        <div className="flex flex-wrap gap-1">
                            {data.dossiers.map(d => (
                                <button
                                    type="button"
                                    key={d.id}
                                    onClick={() => toggleDossier(d.id)}
                                    className={`text-xs px-2 py-0.5 rounded border cursor-pointer ${selectedDossiers.includes(d.id) ? 'bg-purple-600 text-white border-purple-600' : 'border-gray-300 text-gray-600 hover:bg-gray-100'}`}
                                >
                                    {d.title}
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                <div className="flex gap-2 pt-1">
                    <button
                        type="submit"
                        className="flex-1 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 cursor-pointer text-sm"
                    >
                        Creer la tache
                    </button>
                    <button
                        type="button"
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 cursor-pointer text-sm"
                    >
                        Annuler
                    </button>
                </div>
            </form>
        </Modal>
    );
};

export default TaskForm;
