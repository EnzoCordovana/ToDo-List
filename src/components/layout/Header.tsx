import { useApp } from '../../context/AppContext';
import { ETAT_TERMINE, ETATS, ETAT_CLASSES } from '../../types';

const PIE_COLORS: Record<string, string> = {
    'Nouveau':    '#3b82f6',
    'En cours':   '#eab308',
    'Reussi':     '#22c55e',
    'En attente': '#9ca3af',
    'Abandonne':  '#ef4444',
};

function PieChart({ counts }: { counts: Record<string, number> }) {
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    if (total === 0) return null;

    let cumul = 0;
    const slices = Object.entries(counts)
        .filter(([, v]) => v > 0)
        .map(([label, value]) => {
            const pct = value / total;
            const startAngle = cumul * 2 * Math.PI - Math.PI / 2;
            cumul += pct;
            const endAngle = cumul * 2 * Math.PI - Math.PI / 2;
            const r = 28;
            const cx = 32, cy = 32;
            const x1 = cx + r * Math.cos(startAngle);
            const y1 = cy + r * Math.sin(startAngle);
            const x2 = cx + r * Math.cos(endAngle);
            const y2 = cy + r * Math.sin(endAngle);
            const large = pct > 0.5 ? 1 : 0;
            const color = PIE_COLORS[label] ?? '#ccc';
            return { label, path: `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${large},1 ${x2},${y2} Z`, color };
        });

    return (
        <div className="flex items-center gap-2 mt-2">
            <svg width="56" height="56" viewBox="0 0 64 64">
                {slices.map(s => <path key={s.label} d={s.path} fill={s.color} />)}
            </svg>
            <ul className="text-xs space-y-0.5">
                {Object.entries(counts).filter(([, v]) => v > 0).map(([label, value]) => (
                    <li key={label} className={`px-1 rounded ${ETAT_CLASSES[label]}`}>
                        {label} : {value}
                    </li>
                ))}
            </ul>
        </div>
    );
}

interface HeaderProps {
    onOpenResetConfirm: () => void;
    onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onExport: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenResetConfirm, onImport, onExport }) => {
    const { data, vue, setVue } = useApp();

    const total = data.taches.length;
    const nonFinis = data.taches.filter(t => !ETAT_TERMINE.includes(t.etat)).length;

    const counts = Object.values(ETATS).reduce<Record<string, number>>((acc, e) => {
        acc[e] = data.taches.filter(t => t.etat === e).length;
        return acc;
    }, {});

    return (
        <header className="bg-blue-600 text-white">
            <div className="flex items-center justify-between px-6 py-4">
                <div>
                    <h1 className="text-2xl font-bold m-0">Todo-List</h1>
                    <p className="text-blue-100 text-sm mt-1">
                        {total} taches au total — {nonFinis} non terminees
                    </p>
                    <PieChart counts={counts} />
                </div>

                <div className="flex flex-col items-end gap-2">
                    <button
                        onClick={() => setVue(vue === 'taches' ? 'dossiers' : 'taches')}
                        className="bg-white text-blue-600 font-medium px-4 py-1.5 rounded cursor-pointer hover:bg-blue-50 text-sm"
                    >
                        {vue === 'taches' ? 'Voir les dossiers' : 'Voir les taches'}
                    </button>
                    <div className="flex gap-2 text-sm">
                        <button
                            onClick={onExport}
                            className="bg-blue-500 border border-blue-400 px-3 py-1 rounded cursor-pointer hover:bg-blue-400 text-white"
                        >
                            Export
                        </button>
                        <label className="bg-blue-500 border border-blue-400 px-3 py-1 rounded cursor-pointer hover:bg-blue-400 text-white">
                            Import
                            <input type="file" accept=".json" className="hidden" onChange={onImport} />
                        </label>
                        <button
                            onClick={onOpenResetConfirm}
                            className="bg-red-500 border border-red-400 px-3 py-1 rounded cursor-pointer hover:bg-red-400 text-white"
                        >
                            Reset
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
