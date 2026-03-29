import { useApp } from '../context/AppContext';
import { ETATS, ETAT_CLASSES, COULEUR_CLASSES, type EtatTask, type SortKey } from '../types';

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
    { key: 'date_echeance', label: 'Echeance' },
    { key: 'date_creation', label: 'Creation' },
    { key: 'title', label: 'Nom' },
];

const FilterBar: React.FC = () => {
    const {
        data, filters, sortKey, sortDir,
        setSortKey, setSortDir,
        setFilterDossier, setFilterEtat, toggleEnCours, resetFilters,
    } = useApp();

    const hasActiveFilter = filters.dossierId !== null || filters.etat !== null || !filters.enCoursSeulement;

    return (
        <div className="bg-white border-b border-gray-200 px-6 py-3">

            <div className="mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Trier par</span>
                <div className="flex gap-2 mt-1">
                    {SORT_OPTIONS.map(opt => (
                        <button
                            key={opt.key}
                            onClick={() => {
                                if (sortKey === opt.key) {
                                    setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
                                } else {
                                    setSortKey(opt.key);
                                    setSortDir('desc');
                                }
                            }}
                            className={`px-3 py-1 text-sm border rounded cursor-pointer ${sortKey === opt.key ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-100'}`}
                        >
                            {opt.label} {sortKey === opt.key ? (sortDir === 'desc' ? 'v' : '^') : ''}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mb-2">
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Filtrer par etat</span>
                <div className="flex gap-2 mt-1 flex-wrap">
                    <button
                        onClick={toggleEnCours}
                        className={`px-3 py-1 text-sm border rounded cursor-pointer ${filters.enCoursSeulement ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-100'}`}
                    >
                        En cours seulement
                    </button>
                    {Object.values(ETATS).map(etat => (
                        <button
                            key={etat}
                            onClick={() => setFilterEtat(etat as EtatTask)}
                            className={`px-3 py-1 text-sm border rounded cursor-pointer ${filters.etat === etat ? `${ETAT_CLASSES[etat]} border-current` : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-100'}`}
                        >
                            {etat}
                        </button>
                    ))}
                </div>
            </div>

            {data.dossiers.length > 0 && (
                <div className="mb-2">
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Filtrer par dossier</span>
                    <div className="flex gap-2 mt-1 flex-wrap">
                        {data.dossiers.map(d => (
                            <button
                                key={d.id}
                                onClick={() => setFilterDossier(d.id)}
                                className={`px-3 py-1 text-sm border rounded cursor-pointer ${filters.dossierId === d.id ? `${COULEUR_CLASSES[d.color] ?? COULEUR_CLASSES['gray']} border-current` : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-100'}`}
                            >
                                {d.title}
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {hasActiveFilter && (
                <button onClick={resetFilters} className="text-xs text-blue-600 underline cursor-pointer mt-1">
                    Effacer les filtres
                </button>
            )}
        </div>
    );
};

export default FilterBar;
