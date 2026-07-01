import { useEffect } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import './Toast.css';

const Toast = ({ mensaje, visible, onClose, tipo = 'exito' }) => {
    useEffect(() => {
        if (!visible) return;
        const timer = setTimeout(onClose, 3000);
        return () => clearTimeout(timer);
    }, [visible, onClose]);

    if (!visible) return null;

    const error = tipo === 'error';


    return (
        <div 
            className={`toast-container ${error ? 'toast-container-error' : ''}`}
            role="status"
            aria-live="polite"
            aria-atomic="true"
        >
            {error ? (
                <XCircle size={20} className="toast-icono toast-icono-error" aria-hidden="true" />
            ) : (
                <CheckCircle size={20} className="toast-icono" aria-hidden="true" />
            )}
            <span className="toast-mensaje">{mensaje}</span>
        </div>
    );
};

export default Toast;