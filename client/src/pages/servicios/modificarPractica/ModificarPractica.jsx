import './ModificarPractica.css'
import { useNavigate, useLocation } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { useServicios } from '../../../context/ServiciosContext';
import { patchPractica } from '../../../services/serviciosService';
import Popup from '../../../components/popup/Popup';
import EstadoMensaje from '../../../components/estadoMensaje/EstadoMensaje';
import useFormConPopup from '../../../hooks/useFormConPopup';

const ModificarPractica = () => {
    const { medicoId, fetchPracticasMedico } = useServicios();
    const navigate = useNavigate();
    const { state } = useLocation();
    const practica = state?.practica;

    const { form, setForm, error, popupOpen, setPopupOpen, ejecutarGuardar } = useFormConPopup({
        duracionTurnoEnMins: practica?.duracionTurnoEnMins || '',
        costo: practica?.costo || ''
    });

    if (!practica) return <EstadoMensaje tipo="error" mensaje="No encontramos la práctica." />;

    const huboCambios =
        Number(form.duracionTurnoEnMins) !== practica?.duracionTurnoEnMins ||
        Number(form.costo) !== practica?.costo;

    const formularioCompleto = form.duracionTurnoEnMins !== '' && form.costo !== '';
    const puedeGuardar = formularioCompleto && huboCambios;

    const handleGuardar = () => {
        const body = {
            duracionTurnoEnMins: Number(form.duracionTurnoEnMins),
            costo: Number(form.costo)
        };

        const promesa = patchPractica(medicoId, practica._id, body)
            .then(() => fetchPracticasMedico());

        ejecutarGuardar(promesa, () => navigate('/medico/servicios'));
    };

    return (
        <>
            <div className='mod-practica-wrapper' role="main" aria-labelledby="mod-practica-titulo">
                <header className='mod-practica-header'>
                    <h2 id="mod-practica-titulo" className='mod-practica-titulo'>Modificar práctica</h2>
                    <p className='mod-practica-subtitulo'>{practica.nombre}</p>
                </header>
                <Card className='modificar-container'>
                    <CardContent>
                        {error && <EstadoMensaje tipo="error" mensaje={error} />}

                        <form className='modificar-form' aria-label={`Modificar práctica ${practica.nombre}`}>
                            <label htmlFor="duracion" className="form-label">Duración (min)</label>
                            <input
                                id="duracion"
                                type="number"
                                className="form-control"
                                value={form.duracionTurnoEnMins}
                                min="1"
                                onChange={(e) => setForm({ ...form, duracionTurnoEnMins: e.target.value })}
                            />

                            <label htmlFor="costo" className="form-label">Costo ($)</label>
                            <input
                                id="costo"
                                type="number"
                                className="form-control"
                                value={form.costo}
                                min="0"
                                onChange={(e) => setForm({ ...form, costo: e.target.value })}
                            />

                            <div className='modificar-buttons'>
                                <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/medico/servicios')} aria-label="Cancelar y volver a servicios">Cancelar</button>
                                <button type="button" className="btn btn-primary" onClick={() => setPopupOpen(true)} disabled={!puedeGuardar} aria-disabled={!puedeGuardar}>Guardar</button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>

            <Popup
                open={popupOpen}
                title="Modificar práctica"
                message={`Confirme que desea modificar la práctica ${practica.nombre}. Tenga en cuenta que estos cambios solo se verán reflejados en los turnos futuros.`}
                confirmText="Modificar"
                onConfirm={handleGuardar}
                onCancel={() => setPopupOpen(false)}
            />
        </>
    );
};

export default ModificarPractica;