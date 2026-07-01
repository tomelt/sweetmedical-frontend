import './NuevaDisponibilidad.css'
import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { useDisponibilidades } from '../../../context/DisponibilidadesContext';
import { postDisponibilidad } from '../../../services/disponibilidadesService';
import Popup from '../../../components/popup/Popup';
import useFormConPopup from '../../../hooks/useFormConPopup';
import DisponibilidadFormulario from '../../../components/disponibilidad-formulario/DisponibilidadFormulario';
import SedesEstado from '../../../components/sedes-estado/SedesEstado';

const NuevaDisponibilidad = () => {

    const { medicoId, fetchDisponibilidades, sedes, loadingSedes, errorSedes } = useDisponibilidades();
    const navigate = useNavigate();

    const { form, setForm, error, popupOpen, setPopupOpen, ejecutarGuardar } = useFormConPopup(
        { diaSemana: '', horaDesde: '', horaHasta: '', sede: '' });

    const formularioCompleto = form.diaSemana && form.horaDesde && form.horaHasta && form.sede;

    const handleGuardar = () => {
        const body = {
            diaSemana: form.diaSemana,
            horaDesde: form.horaDesde,
            horaHasta: form.horaHasta,
            sedeId: form.sede,
        };

        const promesa = postDisponibilidad(medicoId, body)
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
            <main className='nueva-disp-wrapper' aria-labelledby="nueva-disp-titulo">
                <header className='nueva-disp-header'>
                    <h2 id="nueva-disp-titulo" className='nueva-disp-titulo'>Agregar disponibilidad</h2>
                </header>

                <SedesEstado
                    loading={loadingSedes}
                    error={errorSedes}
                    sedes={sedes}
                    botonVolver={botonVolver}
                >
                    <Card className='modificar-container'>
                        <CardContent>
                            <DisponibilidadFormulario
                                form={form}
                                setForm={setForm}
                                sedes={sedes}
                                error={error}
                                puedeGuardar={formularioCompleto}
                                onGuardar={() => setPopupOpen(true)}
                                onCancelar={() => navigate('/medico/disponibilidad')}
                            />
                        </CardContent>
                    </Card>
                </SedesEstado>
            </main>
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