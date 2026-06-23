import { createContext, useContext, useEffect, useState } from 'react';
import { getEspecialidades, getPracticas } from '../services/serviciosService';

const ServiciosContext = createContext();

export const ServiciosProvider = ({ children }) => {
    const medicoId = '6a39a0e1273713e16856d5d8'

    const [especialidadesMedico, setEspecialidadesMedico] = useState([])
    const [practicasMedico, setPracticasMedico] = useState([])
    const [loading, setLoading] = useState(true);


    const fetchEspecialidadesMedico = () => {
        return getEspecialidades(medicoId)
            .then((data) => setEspecialidadesMedico(data))
            .catch((error) => console.error(error))

    };

    const fetchPraticasMedico = () => {
        return getPracticas(medicoId)
            .then((data) => setPracticasMedico(data))
            .catch((error) => console.error(error))
    };

    useEffect(() => {
        Promise.all([fetchEspecialidadesMedico(), fetchPraticasMedico()])
            .then(() => setLoading(false))
            .catch((error) => console.error(error));
    }, []);

    return (
        <ServiciosContext.Provider value={{ medicoId, especialidadesMedico, practicasMedico, loading, fetchEspecialidadesMedico, fetchPraticasMedico }}>
            {children}
        </ServiciosContext.Provider>
    );
};

export const useServicios = () => useContext(ServiciosContext);