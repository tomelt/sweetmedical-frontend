import './ModificarDisponibilidad.css'
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { useDisponibilidades } from '../../../context/DisponibilidadesContext';
import { patchDisponibilidad } from '../../../services/disponibilidadesService';
import { formatHora } from '../../../utils/tiemposUtils';
import Popup from '../../../components/popup/Popup';
import EstadoMensaje from '../../../components/estadoMensaje/EstadoMensaje';
import useFormConPopup from '../../../hooks/useFormConPopup';
import SedesEstado from '../../../components/sedes-estado/SedesEstado';
import DisponibilidadFormulario from '../../../components/disponibilidad-formulario/DisponibilidadFormulario';

const ModificarDisponibilidad = () => {
    const { medicoId, fetchDisponibilidades, sedes, loadingSedes, errorSedes } = useDisponibilidades();
    const { id } = useParams();
    const navigate = useNavigate();
    const { state } = useLocation();
    const disp = state?.disponibilidad;

    const { form, setForm, error, popupOpen, setPopupOpen, ejecutarGuardar } = useFormConPopup({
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
    }, [loadingSedes, sedes, disp?.sede?.id, setForm]);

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

        const promesa = patchDisponibilidad(medicoId, id, body)
            .then(() => fetchDisponibilidades());

        ejecutarGuardar(promesa, () => navigate('/medico/disponibilidad'));
    };

    const botonVolver = (
        <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/medico/disponibilidad')} aria-label="Volver a disponibilidades">
            Volver
        </button>
    );

    return (
        <>
            <main className='mod-disp-wrapper' aria-labelledby="mod-disp-titulo">
                <header className='mod-disp-header'>
                    <h2 id="mod-disp-titulo" className='mod-disp-titulo'>Modificar disponibilidad</h2>
                </header>

                <SedesEstado loading={loadingSedes} error={errorSedes} sedes={sedes} botonVolver={botonVolver}>
                    <Card className='modificar-container'>
                        <CardContent>
                            <DisponibilidadFormulario
                                form={form}
                                setForm={setForm}
                                sedes={sedes}
                                error={error}
                                puedeGuardar={puedeGuardar}
                                onGuardar={() => setPopupOpen(true)}
                                onCancelar={() => navigate('/medico/disponibilidad')}
                            />
                        </CardContent>
                    </Card>
                </SedesEstado>

            </main >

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
