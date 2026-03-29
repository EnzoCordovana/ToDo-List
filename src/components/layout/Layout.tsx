import Header from './Header';
import Footer from './Footer';
import { useApp } from '../../context/AppContext';

interface LayoutProps {
    children: React.ReactNode;
    onAddTache: () => void;
    onAddDossier: () => void;
    onOpenResetConfirm: () => void;
    onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onExport: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, onAddTache, onAddDossier, onOpenResetConfirm, onImport, onExport }) => {
    const { vue } = useApp();

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header
                onOpenResetConfirm={onOpenResetConfirm}
                onImport={onImport}
                onExport={onExport}
            />
            <main className="flex-1">
                {children}
            </main>
            <Footer onAddTache={onAddTache} onAddDossier={onAddDossier} vue={vue} />
        </div>
    );
};

export default Layout;
