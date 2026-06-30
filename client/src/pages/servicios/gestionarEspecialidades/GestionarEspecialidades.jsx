import './GestionarEspecialidades.css'
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEspecialidadesSistema, postEspecialidad, deleteEspecialidad } from '../../../services/serviciosService';
import { useServicios } from '../../../context/ServiciosContext';
import Popup from '../../../components/popup/Popup';
import Spinner from '../../../components/spinner/Spinner';
import EstadoMensaje from '../../../components/estadoMensaje/EstadoMensaje';
import { mensajeDeError } from '../../../utils/erroresUtils';

const GestionarEspecialidades = () => {
    const { medicoId, fetchEspecialidadesMedico, especialidadesMedico, fetchPracticasMedico, loading } = useServicios();
    const navigate = useNavigate();
    const [especialidades, setEspecialidades] = useState([]);
    const [error, setError] = useState(null);
    const [popupConfig, setPopupConfig] = useState({ open: false, espId: null, nombre: '' });
    const [loadingEspecialidades, setLoadingEspecialidades] = useState(true);

    useEffect(() => {
        getEspecialidadesSistema()
            .then((data) => setEspecialidades(data))
            .catch(() => setError('No se pudieron cargar las especialidades.'))
            .finally(() => setLoadingEspecialidades(false))
    }, []);

    const yaLaTiene = (espId) =>
        especialidadesMedico.some((e) => e.especialidad._id === espId || e.especialidad.id === espId);

    const handleAgregar = (espId) => {
        postEspecialidad(medicoId, { _id: espId })
            .then(() => fetchEspecialidadesMedico())
            .catch((err) => setError(mensajeDeError(err, 'No pudimos agregar la especialidad. Intentá más tarde.')))
    };

    const handleEliminar = () => {
        deleteEspecialidad(medicoId, popupConfig.espId)
            .then(() => Promise.all([fetchEspecialidadesMedico(), fetchPracticasMedico()]))
            .catch((err) => setError(mensajeDeError(err, 'No pudimos eliminar la especialidad. Intentá más tarde.')))
            .finally(() => setPopupConfig({ open: false, espId: null, nombre: '' }));
    };

    const handleEliminarClick = (espId, nombre) => {
        setPopupConfig({ open: true, espId, nombre });
    };

    return (
        <div className='nueva-esp-page' role="main">
            <div className='nueva-esp-wrapper' aria-labelledby="nueva-esp-titulo">
                <header className='nueva-esp-header'>
                    <h2 id="nueva-esp-titulo" className='nueva-esp-titulo'>Agregar especialidad</h2>
                </header>

                <section className='nueva-esp-content' aria-label="Listado de especialidades">
                    {error && <EstadoMensaje tipo="error" mensaje={error} />}

                    {(loading || loadingEspecialidades)
                        ? <Spinner />
                        : (
                            <ol className='especialidades-lista'>
                                {especialidades.map((esp) => {
                                    const tiene = yaLaTiene(esp._id || esp.id);
                                    return (
                                        <li key={esp._id || esp.id} className={`esp-card ${tiene ? 'esp-card--tiene' : ''}`}  aria-label={`${esp.nombre}${tiene ? ', ya agregada' : ''}`}>
                                            <div className='esp-card-info'>
                                                <h3 className='esp-card-nombre'>{esp.nombre}</h3>
                                                <ul className='esp-card-practicas' aria-label={`Prácticas de ${esp.nombre}`}>
                                                    {esp.practicas.map((p) => (
                                                        <li key={p._id || p.id || p}>
                                                            {p.nombre || p}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <button
                                                className={`esp-card-btn ${tiene ? 'esp-card-btn--eliminar' : ''}`}
                                                onClick={() =>
                                                    tiene
                                                        ? handleEliminarClick(esp._id || esp.id, esp.nombre)
                                                        : handleAgregar(esp._id || esp.id)
                                                }
                                                aria-label={tiene ? `Eliminar ${esp.nombre}` : `Agregar ${esp.nombre}`}
                                            >
                                                {tiene ? '✕ Eliminar' : '+ Agregar'}
                                            </button>
                                        </li>
                                    );
                                })}
                            </ol>
                        )}

                    <footer className='nueva-esp-actions'>
                        <button className='btn-volver' onClick={() => navigate('/medico/servicios')} aria-label="Volver a servicios">
                            Volver
                        </button>
                    </footer>
                </section>
            </div>

            <Popup
                open={popupConfig.open}
                title="Eliminar especialidad"
                message={`Confirme que desea eliminar la especialidad ${popupConfig.nombre} de su perfil. Esta acción eliminará también todas las prácticas asociadas y no podrá deshacerse.`}
                confirmText="Eliminar"
                onConfirm={handleEliminar}
                onCancel={() => { setPopupConfig({ open: false, espId: null, nombre: '' }); }}
            />
        </div>
    );
};

export default GestionarEspecialidades;