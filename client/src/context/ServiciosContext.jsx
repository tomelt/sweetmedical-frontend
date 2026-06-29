import { createContext, useContext, useEffect, useState } from 'react';
import { useAutenticacion } from './ContextoAutenticacion';
import { getEspecialidades, getPracticas } from '../services/serviciosService';

const ServiciosContext = createContext();

export const ServiciosProvider = ({ children }) => {
    const { perfil } = useAutenticacion();
    const medicoId = perfil?._id;

    const [especialidadesMedico, setEspecialidadesMedico] = useState([]);
    const [practicasMedico, setPracticasMedico] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchEspecialidadesMedico = () => {
        return getEspecialidades(medicoId)
            .then((data) => setEspecialidadesMedico(data))
            .catch((error) => console.error(error));
    };

    const fetchPracticasMedico = () => {
        return getPracticas(medicoId)
            .then((data) => setPracticasMedico(data))
            .catch((error) => console.error(error));
    };

    useEffect(() => {
        if (!medicoId) return;
        Promise.all([fetchEspecialidadesMedico(), fetchPracticasMedico()])
            .then(() => setLoading(false))
            .catch((error) => console.error(error));
    }, [medicoId]);

    return (
        <ServiciosContext.Provider value={{ medicoId, especialidadesMedico, practicasMedico, loading, fetchEspecialidadesMedico, fetchPracticasMedico }}>
            {children}
        </ServiciosContext.Provider>
    );
};

export const useServicios = () => useContext(ServiciosContext);