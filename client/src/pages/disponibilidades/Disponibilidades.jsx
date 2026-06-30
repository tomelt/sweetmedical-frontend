import './Disponibilidades.css'
import { useNavigate } from 'react-router-dom';
import DisponibilidadPorDia from '../../components/disponibilidades-dias/DisponibilidadPorDia';
import Skeleton from "../../components/disponibilidad-skeleton/Skeleton"
import AddIcon from '@mui/icons-material/Add';
import IconButton from '@mui/material/IconButton';
import { useDisponibilidades } from '../../context/DisponibilidadesContext';
import { DIAS_SEMANA } from '../../utils/diasSemana';
import EstadoMensaje from '../../components/estadoMensaje/EstadoMensaje';

const Disponibilidades = () => {

    const { disponibilidades, loading, errorDisp } = useDisponibilidades();
    const navigate = useNavigate();

    return (
        <div className="disponibilidades-page">
            <header className="disp-header">
                <div className="disp-header-text">
                    <h1 className="disp-header-title">
                        Mis disponibilidades
                    </h1>
                    <p> Definí tus horarios de atención y configurá las sedes donde querés atender. </p>
                </div>
                {!errorDisp && !loading && (
                    <IconButton
                        className="disp-header-btn"
                        aria-label="agregar disponibilidad"
                        onClick={() => navigate('/medico/disponibilidad/nuevaDisponibilidad')}
                    >
                        <AddIcon aria-hidden="true"/>
                    </IconButton>
                )}
            </header>

            <main className="disponibilidades" aria-label="disponibilidades del médico">
                {
                    loading ?
                        (<Skeleton />)
                        : errorDisp ?
                            (<EstadoMensaje tipo="error" mensaje="No pudimos cargar tus disponibilidades. Intentá más tarde." />)
                            : disponibilidades.length === 0 ?
                                (<EstadoMensaje tipo="vacio" mensaje="Todavía no tenés disponibilidades cargadas." />)
                                :
                                (DIAS_SEMANA.map((dia) => {
                                    const dispsDelDia = disponibilidades
                                        .filter(d => d.diaSemana === dia)
                                        .sort((disp1, disp2) => disp1.horaDesde.localeCompare(disp2.horaDesde));

                                    if (dispsDelDia.length === 0) return null;
                                    return (
                                        <DisponibilidadPorDia key={dia} dia={dia} disponibilidades={dispsDelDia} />
                                    );
                                })
                                )
                }

            </main>
        </div>
    );
};

export default Disponibilidades;