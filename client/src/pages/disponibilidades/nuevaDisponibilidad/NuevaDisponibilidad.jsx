import './NuevaDisponibilidad.css'
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { DIAS_SEMANA } from '../../../utils/diasSemana';
import { useDisponibilidades } from '../../../context/DisponibilidadesContext';
import { postDisponibilidad } from '../../../services/disponibilidadesService';
import Popup from '../../../components/popup/Popup';
import Spinner from '../../../components/spinner/Spinner';
import EstadoMensaje from '../../../components/estadoMensaje/EstadoMensaje';

const NuevaDisponibilidad = () => {

    const { medicoId, fetchDisponibilidades, sedes, loadingSedes, errorSedes } = useDisponibilidades();
    const navigate = useNavigate();
    const [error, setError] = useState(null);
    const [popupOpen, setPopupOpen] = useState(false)

    const [form, setForm] = useState({
        diaSemana: '',
        horaDesde: '',
        horaHasta: '',
        sede: ''
    });
    const formularioCompleto = form.diaSemana && form.horaDesde && form.horaHasta && form.sede;

    const handleGuardar = () => {
        const body = {
            diaSemana: form.diaSemana,
            horaDesde: form.horaDesde,
            horaHasta: form.horaHasta,
            sedeId: form.sede,
        };

        postDisponibilidad(medicoId, body)
            .then(() => fetchDisponibilidades())
            .then(() => navigate('/medico/disponibilidad'))
            .catch((error) => {
                if (error.tipo === 'conexion' || error.status >= 500) {
                    setError('No pudimos guardar la disponibilidad. Intentá más tarde.');
                } else {
                    setError(error.message);
                }
            }
            )
            .finally(() => setPopupOpen(false));
    };

    const botonVolver = (
        <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/medico/disponibilidad')}>
            Volver
        </button>
    );

    return (
        <>
            <div className='nueva-disp-wrapper'>
                <header className='nueva-disp-header'>
                    <h2 className='nueva-disp-titulo'>Agregar disponibilidad</h2>
                </header>
                {loadingSedes ?
                    (<div className='spinner'> <Spinner /> </div>)
                    : errorSedes ?
                        (<section className="estado-con-accion" >
                            <EstadoMensaje tipo="error" mensaje="No pudimos cargar las sedes. Intentá más tarde." />
                            {botonVolver} 
                        </section>)
                        : sedes.length === 0 ?
                            (<section className="estado-con-accion">
                                <EstadoMensaje tipo="vacio" mensaje="No hay sedes disponibles por el momento." />
                                {botonVolver}
                            </section>)
                            :
                            (<Card className='modificar-container'>
                                <CardContent>
                                    {error && (<EstadoMensaje tipo="error" mensaje={error} />)}

                                    <form className='modificar-form'>
                                        <label className="form-label">Día</label>
                                        <select
                                            className="form-select"
                                            value={form.diaSemana}
                                            onChange={(e) => setForm({ ...form, diaSemana: e.target.value })}
                                        >
                                            <option value="">Seleccioná un día</option>
                                            {DIAS_SEMANA.map((dia) => (
                                                <option key={dia}>{dia}</option>
                                            ))}
                                        </select>

                                        <label className="form-label">Hora desde</label>
                                        <input type="time" className="form-control" value={form.horaDesde}
                                            onChange={(e) => setForm({ ...form, horaDesde: e.target.value })} />

                                        <label className="form-label">Hora hasta</label>
                                        <input type="time" className="form-control" value={form.horaHasta}
                                            onChange={(e) => setForm({ ...form, horaHasta: e.target.value })} />

                                        <label className="form-label">Sede</label>
                                        <select
                                            className="form-select"
                                            value={form.sede}
                                            onChange={(e) => setForm({ ...form, sede: e.target.value })}
                                        >
                                            <option value="">Seleccioná una sede</option>
                                            {sedes.map((sede) => (
                                                <option key={sede._id} value={sede._id}>
                                                    {sede.nombre} - {sede.direccion}
                                                </option>
                                            ))}
                                        </select>

                                        <div className='modificar-buttons'>
                                            <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/medico/disponibilidad')}>Cancelar</button>
                                            <button type="button" className="btn btn-primary" onClick={() => setPopupOpen(true)} disabled={!formularioCompleto}>Guardar</button>
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>
                            )}
            </div>
            <Popup
                open={popupOpen}
                title="Agregar disponibilidad"
                message={`Confirme que desea agregar esta disponibilidad. A partir de ese momento, los pacientes podrán reservar turnos en este horario.`}
                confirmText="Confirmar"
                onConfirm={handleGuardar}
                onCancel={() => setPopupOpen(false)}
            />
        </>
    );
};

export default NuevaDisponibilidad;