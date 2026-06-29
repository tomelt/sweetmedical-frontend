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
    const [errorEspecialidades, setErrorEspecialidades] = useState(null);
    const [errorPracticas, setErrorPracticas] = useState(null);

    const fetchEspecialidadesMedico = () => {
        return getEspecialidades(medicoId)
            .then((data) => setEspecialidadesMedico(data))
            .catch((error) => {
                setErrorEspecialidades(error.message);
                throw error;
            });

    };

    const fetchPracticasMedico = () => {
        return getPracticas(medicoId)
            .then((data) => setPracticasMedico(data))
            .catch((error) => {
                setErrorPracticas(error.message);
                throw error;
            });
    };

    useEffect(() => {
        if (!medicoId) return; 

        setLoading(true);      
        Promise.all([fetchEspecialidadesMedico(), fetchPracticasMedico()])
            .catch((error) => console.error(error))  
            .finally(() => setLoading(false));
    }, [medicoId]); 
    
    return (
        <ServiciosContext.Provider value={{ medicoId, especialidadesMedico, practicasMedico, loading, fetchEspecialidadesMedico, fetchPracticasMedico, errorEspecialidades, errorPracticas }}>
            {children}
        </ServiciosContext.Provider>
    );
};

export const useServicios = () => useContext(ServiciosContext);