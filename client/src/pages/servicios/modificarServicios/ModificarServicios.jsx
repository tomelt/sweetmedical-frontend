import { useNavigate } from 'react-router-dom';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import './ModificarServicios.css';

const ModificarServicios = () => {
    const navigate = useNavigate();

    return (
        <Card className='modificar-servicios-container'>
            <CardContent className='modificar-servicios-content'>
                <div className="spinner-border text-danger mb-3" role="status" />
                <h2 className='modificar-servicios-titulo'>Work in progress</h2>
                <p className='modificar-servicios-texto'>Esta funcionalidad estará disponible próximamente (cuando se integre el backend).</p>
                <button className="btn btn-danger" onClick={() => navigate('/medico/servicios')}>
                    Volver a Servicios
                </button>
            </CardContent>
        </Card>
    );
};

export default ModificarServicios;