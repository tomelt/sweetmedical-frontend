import { useState } from 'react';
import { mensajeDeError } from '../utils/erroresUtils';

const useDisponibilidadForm = (initialValues) => {
    const [form, setForm] = useState(initialValues);
    const [error, setError] = useState(null);
    const [popupOpen, setPopupOpen] = useState(false);

    const ejecutarGuardar = (promesa, onExito) => {
        promesa
            .then(onExito)
            .catch((err) => setError(mensajeDeError(err, 'No pudimos guardar. Intentá más tarde.')))
            .finally(() => setPopupOpen(false));
    };

    return { form, setForm, error, popupOpen, setPopupOpen, ejecutarGuardar };
};

export default useDisponibilidadForm;