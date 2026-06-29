import { createContext, useContext, useEffect, useState } from 'react';
import { getDisponibilidades, getSedes } from '../services/disponibilidadesService';

const DisponibilidadesContext = createContext();

export const DisponibilidadesProvider = ({ children }) => {
    const medicoId = '6a39a0e1273713e16856d5d8'
    // const medicoId = '6a39a131273713e16856d5db'

    const [disponibilidades, setDisponibilidades] = useState([]);
    const [sedes, setSedes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadingSedes, setLoadingSedes] = useState(true);
    const [errorDisp, setErrorDisp] = useState(null);
    const [errorSedes, setErrorSedes] = useState(null);

    const fetchDisponibilidades = () => {
        setLoading(true);
        return getDisponibilidades(medicoId)
            .then((data) => setDisponibilidades(data))
            .catch((error) => {
                setErrorDisp(error.message);
                throw error;
            })
            .finally(() => setLoading(false));
    };

    const fetchSedes = () => {
        setLoadingSedes(true);
        return getSedes()
            .then((data) => setSedes(data))
            .catch((error) => { 
                setErrorSedes(error.message);
                throw error;
            })
            .finally(() => setLoadingSedes(false));
    };

    useEffect(() => {
        fetchDisponibilidades();
        fetchSedes();
    }, []);

    return (
        <DisponibilidadesContext.Provider value={{ disponibilidades, loading, fetchDisponibilidades, sedes, medicoId, loadingSedes, errorDisp, errorSedes }}>
            {children}
        </DisponibilidadesContext.Provider>
    );
};

export const useDisponibilidades = () => useContext(DisponibilidadesContext);