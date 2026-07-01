import './NuevaPractica.css'
import { useNavigate, useLocation } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { useServicios } from '../../../context/ServiciosContext';
import { postPractica } from '../../../services/serviciosService';
import Popup from '../../../components/popup/Popup';
import Spinner from '../../../components/spinner/Spinner';
import EstadoMensaje from '../../../components/estadoMensaje/EstadoMensaje';
import useFormConPopup from '../../../hooks/useFormConPopup';

const NuevaPractica = () => {
    const { medicoId, especialidadesMedico, practicasMedico, fetchPracticasMedico, loading } = useServicios();
    const navigate = useNavigate();
    const { state } = useLocation();
    const especialidadId = state?.especialidadId;

    const { form, setForm, error, popupOpen, setPopupOpen, ejecutarGuardar } = useFormConPopup({
        practicaId: '',
        duracionTurnoEnMins: '',
        costo: ''
    });

    const espNombre = especialidadesMedico.find(
        e => e.especialidad._id === especialidadId || e.especialidad.id === especialidadId
    )?.especialidad.nombre;

    const formularioCompleto = form.practicaId && form.duracionTurnoEnMins && form.costo;

    if (!especialidadId) return <EstadoMensaje tipo="error" mensaje="No encontramos la especialidad." />;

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

    const disponibles = practicasDisponibles();

    const handleGuardar = () => {
        const body = {
            especialidadId,
            practicaId: form.practicaId,
            duracionTurnoEnMins: Number(form.duracionTurnoEnMins),
            costo: Number(form.costo)
        };

        const promesa = postPractica(medicoId, body)
            .then(() => fetchPracticasMedico());

        ejecutarGuardar(promesa, () => navigate('/medico/servicios'));
    };

    return (
        <>
            <div className='nueva-practica-wrapper' role="main" aria-labelledby="nueva-practica-titulo">
                <header className='nueva-practica-header'>
                    <h2 id="nueva-practica-titulo" className='nueva-practica-titulo'>Nueva práctica</h2>
                    <p className='nueva-practica-subtitulo'>{espNombre}</p>
                </header>
                {loading
                    ? <Spinner />
                    : disponibles.length === 0 ?
                        (
                            <div className="estado-con-accion">
                                <EstadoMensaje tipo="vacio" mensaje="No hay prácticas disponibles para agregar en esta especialidad." />
                                <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/medico/servicios')} aria-label="Volver a servicios">
                                    Volver
                                </button>
                            </div>
                        )
                        : (
                            <Card className='modificar-container'>
                                <CardContent>
                                    {error && <EstadoMensaje tipo="error" mensaje={error} />}

                                    <form className='modificar-form' aria-label={`Nueva práctica para ${espNombre}`}>
                                        <label htmlFor="practica" className="form-label">Práctica</label>
                                        <select
                                            id="practica"
                                            className="form-select"
                                            value={form.practicaId}
                                            onChange={(e) => setForm({ ...form, practicaId: e.target.value })}
                                        >
                                            <option value="">Seleccioná una práctica</option>
                                            {disponibles.map((p) => (
                                                <option key={p._id || p.id} value={p._id || p.id}>
                                                    {p.nombre}
                                                </option>
                                            ))}
                                        </select>

                                        <label  htmlFor="duracion" className="form-label">Duración (min)</label>
                                        <input
                                            id="duracion"
                                            type="number"
                                            className="form-control"
                                            value={form.duracionTurnoEnMins}
                                            min="1"
                                            disabled={!form.practicaId}
                                            aria-disabled={!form.practicaId}
                                            onChange={(e) => setForm({ ...form, duracionTurnoEnMins: e.target.value })}
                                        />

                                        <label htmlFor="costo" className="form-label">Costo ($)</label>
                                        <input
                                            id="costo"
                                            type="number"
                                            className="form-control"
                                            value={form.costo}
                                            min="0"
                                            disabled={!form.practicaId}
                                            aria-disabled={!form.practicaId}
                                            onChange={(e) => setForm({ ...form, costo: e.target.value })}
                                        />

                                        <div className='modificar-buttons'>
                                            <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/medico/servicios')} aria-label="Cancelar y volver a servicios">Cancelar</button>
                                            <button type="button" className="btn btn-primary" onClick={() => setPopupOpen(true)} disabled={!formularioCompleto} aria-disabled={!formularioCompleto}>Guardar</button>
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