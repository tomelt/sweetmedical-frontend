import './ModificarDisponibilidad.css'
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { DIAS_SEMANA } from '../../../utils/diasSemana';
import { useDisponibilidades } from '../../../context/DisponibilidadesContext';
import { patchDisponibilidad } from '../../../services/disponibilidadesService';
import { formatHora } from '../../../utils/tiemposUtils';
import Popup from '../../../components/popup/Popup';
import Spinner from '../../../components/spinner/Spinner';
import EstadoMensaje from '../../../components/estadoMensaje/EstadoMensaje';

const ModificarDisponibilidad = () => {
    const { medicoId, fetchDisponibilidades, sedes, loadingSedes, errorSedes } = useDisponibilidades();
    const { id } = useParams();
    const navigate = useNavigate();
    const { state } = useLocation();
    const disp = state?.disponibilidad;
    const [error, setError] = useState(null);
    const [popupOpen, setPopupOpen] = useState(false)

    const [form, setForm] = useState({
        diaSemana: disp?.diaSemana || '',
        horaDesde: formatHora(disp?.horaDesde),
        horaHasta: formatHora(disp?.horaHasta),
        sede: ''
    });

    useEffect(() => {
        if (!loadingSedes) {
            setForm(prev => ({
                ...prev,
                sede: sedes.find(s => s._id === disp?.sede?.id)?._id || disp?.sede?.id || ''
            }));
        }
    }, [loadingSedes, sedes, disp?.sede?.id]);

    if (!disp) return <EstadoMensaje tipo="error" mensaje="No encontramos la disponibilidad." />;

    const huboCambios =
        form.diaSemana !== disp?.diaSemana ||
        form.horaDesde !== formatHora(disp?.horaDesde) ||
        form.horaHasta !== formatHora(disp?.horaHasta) ||
        form.sede !== (sedes.find(s => s._id === disp?.sede?.id)?._id || disp?.sede?.id || '');

    const formularioCompleto = form.diaSemana && form.horaDesde && form.horaHasta && form.sede;

    const puedeGuardar = formularioCompleto && huboCambios;

    const handleGuardar = () => {
        const body = {
            diaSemana: form.diaSemana,
            horaDesde: form.horaDesde,
            horaHasta: form.horaHasta,
            sedeId: form.sede,
        };

        patchDisponibilidad(medicoId, id, body)
            .then(() => fetchDisponibilidades())
            .then(() => navigate('/medico/disponibilidad'))
            .catch((err) => {
                if (err.tipo === 'conexion' || err.status >= 500) {
                    setError('No pudimos guardar los cambios. Intentá más tarde.');
                } else {
                    setError(err.message);
                }
            })
            .finally(() => setPopupOpen(false));
    };

    const botonVolver = (
        <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/medico/disponibilidad')}>
            Volver
        </button>
    );

    return (
        <>
            <div className='mod-disp-wrapper'>
                <header className='mod-disp-header'>
                    <h2 className='mod-disp-titulo'>Modificar disponibilidad</h2>
                </header>
                {loadingSedes ?
                    <Spinner />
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
                            (< Card className='modificar-container'>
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
                                                <option key={dia} value={dia}>{dia}</option>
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
                                            <button type="button" className="btn btn-primary" onClick={() => setPopupOpen(true)} disabled={!puedeGuardar} >Guardar</button>
                                        </div>
                                    </form>
                                </CardContent>
                            </Card>
                            )}
            </div >

            <Popup
                open={popupOpen}
                title="Modificar diponibilidad"
                message={`Confirme que desea modificar esta disponibilidad. Tenga en cuenta que los turnos ya reservados no se verán afectados por este cambio.`}
                confirmText="Modificar"
                onConfirm={handleGuardar}
                onCancel={() => setPopupOpen(false)}
            />

        </>
    );
};

export default ModificarDisponibilidad;
