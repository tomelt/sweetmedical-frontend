import './disponibilidadItem.css'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { Link } from "react-router-dom"
import { useNavigate } from 'react-router-dom';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const DisponibilidadItem = ({ disponibilidad }) => {
  const navigate = useNavigate();

  return (
    <Card className='disponibilidad-card' role="article" aria-label="información de la disponibilidad">
      <CardContent className='disponibilidad-content'>
        <div className='disponibilidad-info' role="group" aria-label="datos de disponibilidad">
          <p> {disponibilidad.diaSemana}</p>
          <p> {disponibilidad.horaDesde} - {disponibilidad.horaHasta} </p>
          <p> {disponibilidad.sede.nombre}, {disponibilidad.sede.direccion} </p>
        </div>
        <div className='disponibilidad-buttons' role="group" aria-label="acciones">
          <IconButton aria-label="modificar disponibilidad" onClick={() => navigate(`/disponibilidad/modificar/${disponibilidad.id}`, { state: { disponibilidad } })}>
            <EditIcon className='icon-edit' />
          </IconButton>
          <IconButton  aria-label="eliminar disponibilidad" onClick={() => navigate(`/servicios/modificar`)}>
            <DeleteIcon className='icon-delete'/>
          </IconButton>
        </div>
      </CardContent>
    </Card>
  );
};

export default DisponibilidadItem; 