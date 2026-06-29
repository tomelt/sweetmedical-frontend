import { useEffect } from 'react';
import { CheckCircle } from 'lucide-react';
import './Toast.css';

const Toast = ({ mensaje, visible, onClose }) => {
    useEffect(() => {
        if (!visible) return;
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [visible, onClose]);

    if (!visible) return null;

    return (
        <div className="toast-container">
            <CheckCircle size={20} className="toast-icono" />
            <span className="toast-mensaje">{mensaje}</span>
        </div>
    );
};

export default Toast;