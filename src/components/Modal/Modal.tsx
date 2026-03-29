import { useEffect, type ReactNode } from 'react';

interface ModalProps {
    title: string;
    onClose: () => void;
    children: ReactNode;
}

const Modal: React.FC<ModalProps> = ({ title, onClose, children }) => {
    useEffect(() => {
        function onKey(e: KeyboardEvent) { if (e.key === 'Escape') onClose(); }
        document.addEventListener('keydown', onKey);
        return () => document.removeEventListener('keydown', onKey);
    }, [onClose]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40" onClick={onClose}>
            <div className="bg-white rounded border border-gray-300 w-full max-w-lg mx-4 p-6" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-200">
                    <p className="font-semibold text-gray-900">{title}</p>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-700 cursor-pointer text-lg leading-none">x</button>
                </div>
                {children}
            </div>
        </div>
    );
};

export default Modal;
