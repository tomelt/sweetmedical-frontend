import { createContext, useContext, useEffect, useState } from 'react';
import { getDisponibilidades, getSedes } from '../services/disponibilidadesService';

const DisponibilidadesContext = createContext();

export const DisponibilidadesProvider = ({ children }) => {
    const medicoId = '6a39a0e1273713e16856d5d8'

    const [disponibilidades, setDisponibilidades] = useState([]);
    const [loading, setLoading] = useState(true);
    const [sedes, setSedes] = useState([]);
    const [loadingSedes, setLoadingSedes] = useState(true);

    const fetchDisponibilidades = () => {
        setLoading(true);
        return getDisponibilidades(medicoId)
            .then((data) => setDisponibilidades(data))
            .catch((error) => console.error(error))
            .finally(() => setLoading(false));
    };

    const fetchSedes = () => {
        setLoadingSedes(true);
        return getSedes()
            .then((data) => setSedes(data))
            .catch((error) => {
                console.error("Error al cargar las sedes", error);
            })
            .finally(() => setLoadingSedes(false));
    };

    useEffect(() => {
        fetchDisponibilidades();
        fetchSedes();
    }, []);

    return (
        <DisponibilidadesContext.Provider value={{ disponibilidades, loading, fetchDisponibilidades, sedes, medicoId, loadingSedes }}>
            {children}
        </DisponibilidadesContext.Provider>
    );
};

export const useDisponibilidades = () => useContext(DisponibilidadesContext);