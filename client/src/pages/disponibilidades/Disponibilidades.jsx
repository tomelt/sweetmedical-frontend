import './Disponibilidades.css'
import { useNavigate } from 'react-router-dom';
import DisponibilidadPorDia from '../../components/disponibilidades-dias/DisponibilidadPorDia';
import Skeleton from "../../components/disponibilidad-skeleton/Skeleton"
import AddIcon from '@mui/icons-material/Add';
import IconButton from '@mui/material/IconButton';
import { useDisponibilidades } from '../../context/DisponibilidadesContext';
import { DIAS_SEMANA } from '../../utils/diasSemana';

const Disponibilidades = () => {

    const { disponibilidades, loading } = useDisponibilidades();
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
                <IconButton
                    className="disp-header-btn"
                    aria-label="agregar disponibilidad"
                    onClick={() => navigate('/medico/disponibilidad/nuevaDisponibilidad')}
                >
                    <AddIcon />
                </IconButton>
            </header>

            <main className="disponibilidades" role="main" aria-label="disponibilidades del médico">
                {
                    loading
                        ?
                        (<Skeleton />)
                        :
                        (DIAS_SEMANA.map((dia) => {
                            const dispDelDia = disponibilidades.filter(d => d.diaSemana === dia);
                            if (dispDelDia.length === 0) return null;
                            return (
                                <DisponibilidadPorDia key={dia} dia={dia} disponibilidades={dispDelDia} />
                            );
                        })
                        )
                }

            </main>
        </div>
    );
};

export default Disponibilidades;