import Modal from './Modal';

interface ConfirmResetProps {
    onConfirm: () => void;
    onClose: () => void;
}

const ConfirmReset: React.FC<ConfirmResetProps> = ({ onConfirm, onClose }) => {
    return (
        <Modal title="Remise a zero" onClose={onClose}>
            <p className="text-sm text-gray-600">
                Etes-vous sur(e) de vouloir remettre a zero ? Toutes les modifications seront perdues.
            </p>
            <div className="flex gap-2 pt-2">
                <button
                    onClick={() => { onConfirm(); onClose(); }}
                    className="flex-1 py-2 bg-red-600 text-white rounded hover:bg-red-700 cursor-pointer text-sm"
                >
                    Oui, remettre a zero
                </button>
                <button
                    onClick={onClose}
                    className="flex-1 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 cursor-pointer text-sm"
                >
                    Annuler
                </button>
            </div>
        </Modal>
    );
};

export default ConfirmReset;
