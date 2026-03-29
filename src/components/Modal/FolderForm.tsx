import { useState } from 'react';
import { COULEURS, COULEUR_CLASSES } from '../../types';
import { useApp } from '../../context/AppContext';
import Modal from './Modal';

interface FolderFormProps {
    onClose: () => void;
}

const FolderForm: React.FC<FolderFormProps> = ({ onClose }) => {
    const { addDossier } = useApp();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [color, setColor] = useState<string>('purple');
    const [errors, setErrors] = useState<Record<string, string>>({});

    function submit(e: React.FormEvent) {
        e.preventDefault();
        const errs: Record<string, string> = {};
        if (title.trim().length < 3) errs.title = 'Minimum 3 caracteres';
        if (Object.keys(errs).length > 0) { setErrors(errs); return; }
        addDossier({ title: title.trim(), description, color, icon: '', type: '' });
        onClose();
    }

    return (
        <Modal title="Nouveau dossier" onClose={onClose}>
            <form onSubmit={submit} className="space-y-3">
                <div>
                    <label className="text-xs text-gray-500 block mb-0.5">Intitule *</label>
                    <input
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        placeholder="Nom du dossier (min. 3 car.)"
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

                <div>
                    <label className="text-xs text-gray-500 block mb-1">Couleur</label>
                    <div className="flex gap-2 flex-wrap">
                        {COULEURS.map(c => (
                            <button
                                type="button"
                                key={c}
                                onClick={() => setColor(c)}
                                className={`w-7 h-7 rounded-full border-2 cursor-pointer ${COULEUR_CLASSES[c]} ${color === c ? 'border-gray-900' : 'border-transparent'}`}
                            />
                        ))}
                    </div>
                </div>

                <div className="flex gap-2 pt-1">
                    <button
                        type="submit"
                        className="flex-1 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 cursor-pointer text-sm"
                    >
                        Creer le dossier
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

export default FolderForm;
