import { createContext, useContext, useEffect, useState } from 'react';
import { useAutenticacion } from './ContextoAutenticacion';
import { getDisponibilidades, getSedes } from '../services/disponibilidadesService';
import { useCallback } from 'react';

const DisponibilidadesContext = createContext();

export const DisponibilidadesProvider = ({ children }) => {
    const { perfil } = useAutenticacion();
    const medicoId = perfil?._id;

    const [disponibilidades, setDisponibilidades] = useState([]);
    const [sedes, setSedes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingSedes, setLoadingSedes] = useState(true);
    const [errorDisp, setErrorDisp] = useState(null);
    const [errorSedes, setErrorSedes] = useState(null);

    const fetchDisponibilidades = useCallback(() => {
        setLoading(true);
        return getDisponibilidades(medicoId)
            .then((data) => setDisponibilidades(data))
            .catch((error) => {
                setErrorDisp(error.message);
                throw error;
            })
            .finally(() => setLoading(false));
    }, [medicoId]);

    const fetchSedes = useCallback(() => {
        setLoadingSedes(true);
        return getSedes()
            .then((data) => setSedes(data))
            .catch((error) => {
                setErrorSedes(error.message);
                throw error;
            })
            .finally(() => setLoadingSedes(false));
    }, []);

    useEffect(() => {
        if (!medicoId) return;
        fetchDisponibilidades().catch(() => { });
        fetchSedes().catch(() => { });
    }, [medicoId, fetchDisponibilidades, fetchSedes]);

    return (
        <DisponibilidadesContext.Provider value={{ disponibilidades, loading, fetchDisponibilidades, sedes, medicoId, loadingSedes, errorDisp, errorSedes }}>
            {children}
        </DisponibilidadesContext.Provider>
    );
};

export const useDisponibilidades = () => useContext(DisponibilidadesContext);