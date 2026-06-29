import './NuevaPractica.css'
import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { useServicios } from '../../../context/ServiciosContext';
import { postPractica } from '../../../services/serviciosService';
import Popup from '../../../components/popup/Popup';
import Spinner from '../../../components/spinner/Spinner';
import EstadoMensaje from '../../../components/estadoMensaje/EstadoMensaje';

const NuevaPractica = () => {
    const { medicoId, especialidadesMedico, practicasMedico, fetchPracticasMedico, loading } = useServicios();
    const navigate = useNavigate();
    const { state } = useLocation();
    const especialidadId = state?.especialidadId;
    const [error, setError] = useState(null);
    const [popupOpen, setPopupOpen] = useState(false)

    const espNombre = especialidadesMedico.find(
        e => e.especialidad._id === especialidadId || e.especialidad.id === especialidadId
    )?.especialidad.nombre;

    const [form, setForm] = useState({
        practicaId: '',
        duracionTurnoEnMins: '',
        costo: ''
    });

    const formularioCompleto = form.practicaId && form.duracionTurnoEnMins && form.costo;

    const practicasDisponibles = () => {
        const espMedico = especialidadesMedico.find(
            e => e.especialidad._id === especialidadId || e.especialidad.id === especialidadId
        );
        if (!espMedico) return [];

        const idsPracticasMedico = practicasMedico.map(p => p.codigo);
        return espMedico.especialidad.practicas.filter(
            p => !idsPracticasMedico.includes(p.codigo)
        );
    };

    if (!especialidadId) return <EstadoMensaje tipo="error" mensaje="No encontramos la especialidad." />;
    const disponibles = practicasDisponibles();

    const handleGuardar = () => {
        const body = {
            especialidadId,
            practicaId: form.practicaId,
            duracionTurnoEnMins: Number(form.duracionTurnoEnMins),
            costo: Number(form.costo)
        };

        postPractica(medicoId, body)
            .then(() => fetchPracticasMedico())
            .then(() => navigate('/medico/servicios'))
            .catch((err) => {
                if (err.tipo === 'conexion' || err.status >= 500) {
                    setError('No pudimos guardar la práctica. Intentá más tarde.');
                } else {
                    setError(err.message);
                }
            })
            .finally(() => setPopupOpen(false));
    };

    return (
        <>
            <div className='nueva-practica-wrapper'>
                <header className='nueva-practica-header'>
                    <h2 className='nueva-practica-titulo'>Nueva práctica</h2>
                    <p className='nueva-practica-subtitulo'>{espNombre}</p>
                </header>
                {loading
                    ? <Spinner />
                    : disponibles.length === 0 ?
                        (
                            <div className="estado-con-accion">
                                <EstadoMensaje tipo="vacio" mensaje="No hay prácticas disponibles para agregar en esta especialidad." />
                                <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/medico/servicios')}>
                                    Volver
                                </button>
                            </div>
                        )
                        : (
                            <Card className='modificar-container'>
                                <CardContent>
                                    {error && <EstadoMensaje tipo="error" mensaje={error} />}

                                    <form className='modificar-form'>
                                        <label className="form-label">Práctica</label>
                                        <select
                                            className="form-select"
                                            value={form.practicaId}
                                            onChange={(e) => setForm({ ...form, practicaId: e.target.value })}
                                        >
                                            <option value="">Seleccioná una práctica</option>
                                            {practicasDisponibles().map((p) => (
                                                <option key={p._id || p.id} value={p._id || p.id}>
                                                    {p.nombre}
                                                </option>
                                            ))}
                                        </select>

                                        <label className="form-label">Duración (min)</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={form.duracionTurnoEnMins}
                                            min="1"
                                            disabled={!form.practicaId}
                                            onChange={(e) => setForm({ ...form, duracionTurnoEnMins: e.target.value })}
                                        />

                                        <label className="form-label">Costo ($)</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            value={form.costo}
                                            min="0"
                                            disabled={!form.practicaId}
                                            onChange={(e) => setForm({ ...form, costo: e.target.value })}
                                        />

                                        <div className='modificar-buttons'>
                                            <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/medico/servicios')}>Cancelar</button>
                                            <button type="button" className="btn btn-primary" onClick={() => setPopupOpen(true)} disabled={!formularioCompleto}>Guardar</button>
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>
                        )}
            </div>

            <Popup
                open={popupOpen}
                title="Agregar práctica"
                message="Confirme que desea agregar esta práctica. A partir de ese momento, los pacientes podrán reservar turnos para la misma."
                confirmText="Confirmar"
                onConfirm={handleGuardar}
                onCancel={() => setPopupOpen(false)}
            />
        </>
    );
};

export default NuevaPractica;