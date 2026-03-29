interface FooterProps {
    onAddTache: () => void;
    onAddDossier: () => void;
    vue: 'taches' | 'dossiers';
}

const Footer: React.FC<FooterProps> = ({ onAddTache, onAddDossier, vue }) => {
    return (
        <footer className="bg-gray-100 border-t border-gray-300 p-4 text-center">
            <button
                onClick={vue === 'taches' ? onAddTache : onAddDossier}
                className="bg-blue-600 text-white px-6 py-2 rounded cursor-pointer hover:bg-blue-700 text-sm font-medium"
            >
                + Ajouter {vue === 'taches' ? 'une tache' : 'un dossier'}
            </button>
            {vue === 'taches' && (
                <button
                    onClick={onAddDossier}
                    className="ml-3 bg-white border border-gray-300 text-gray-600 px-4 py-2 rounded cursor-pointer hover:bg-gray-50 text-sm"
                >
                    + Dossier
                </button>
            )}
        </footer>
    );
};

export default Footer;
