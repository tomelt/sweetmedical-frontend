import './ModificarPractica.css'
import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { useServicios } from '../../../context/ServiciosContext';
import { patchPractica } from '../../../services/serviciosService';
import Popup from '../../../components/popup/Popup';
import EstadoMensaje from '../../../components/estadoMensaje/EstadoMensaje';

const ModificarPractica = () => {
    const { medicoId, fetchPracticasMedico } = useServicios();
    const navigate = useNavigate();
    const { state } = useLocation();
    const practica = state?.practica;
    const [error, setError] = useState(null);
    const [popupOpen, setPopupOpen] = useState(false)

    const [form, setForm] = useState({
        duracionTurnoEnMins: practica?.duracionTurnoEnMins || '',
        costo: practica?.costo || ''
    });

    const huboCambios =
        Number(form.duracionTurnoEnMins) !== practica?.duracionTurnoEnMins ||
        Number(form.costo) !== practica?.costo;

    const formularioCompleto = form.duracionTurnoEnMins !== '' && form.costo !== '';
    const puedeGuardar = formularioCompleto && huboCambios;
    
    if (!practica) return <EstadoMensaje tipo="error" mensaje="No encontramos la práctica." />;

    const handleGuardar = () => {
        const body = {
            duracionTurnoEnMins: Number(form.duracionTurnoEnMins),
            costo: Number(form.costo)
        };

        patchPractica(medicoId, practica._id, body)
            .then(() => fetchPracticasMedico())
            .then(() => navigate('/medico/servicios'))
            .catch((err) => {
                if (err.tipo === 'conexion' || err.status >= 500) {
                    setError('No pudimos guardar los cambios. Intentá más tarde.');
                } else {
                    setError(err.message);
                }
            })
            .finally(() => setPopupOpen(false));
    };

    if (!practica)
        return <EstadoMensaje tipo="error" mensaje="No encontramos la práctica." />;

    return (
        <>
            <div className='mod-practica-wrapper'>
                <header className='mod-practica-header'>
                    <h2 className='mod-practica-titulo'>Modificar práctica</h2>
                    <p className='mod-practica-subtitulo'>{practica?.nombre}</p>
                </header>
                <Card className='modificar-container'>
                    <CardContent>
                        {error && <EstadoMensaje tipo="error" mensaje={error} />}

                        <form className='modificar-form'>
                            <label className="form-label">Duración (min)</label>
                            <input
                                type="number"
                                className="form-control"
                                value={form.duracionTurnoEnMins}
                                min="1"
                                onChange={(e) => setForm({ ...form, duracionTurnoEnMins: e.target.value })}
                            />

                            <label className="form-label">Costo ($)</label>
                            <input
                                type="number"
                                className="form-control"
                                value={form.costo}
                                min="0"
                                onChange={(e) => setForm({ ...form, costo: e.target.value })}
                            />

                            <div className='modificar-buttons'>
                                <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/medico/servicios')}>Cancelar</button>
                                <button type="button" className="btn btn-primary" onClick={() => setPopupOpen(true)} disabled={!puedeGuardar} >Guardar</button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>

            <Popup
                open={popupOpen}
                title="Modificar práctica"
                message={`Confirme que desea modificar la práctica ${practica?.nombre}. Tenga en cuenta que estos cambios solo se verán reflejados en los turnos futuros.`}
                confirmText="Modificar"
                onConfirm={handleGuardar}
                onCancel={() => setPopupOpen(false)}
            />
        </>
    );
};

export default ModificarPractica;