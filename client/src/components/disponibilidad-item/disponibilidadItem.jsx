import AccessTimeIcon from '@mui/icons-material/AccessTime';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import RoomIcon from '@mui/icons-material/Room';
import IconButton from '@mui/material/IconButton';
import { useNavigate } from 'react-router-dom';
import './disponibilidadItem.css';

const DisponibilidadItem = ({ disponibilidad }) => {
  const navigate = useNavigate();

  return (
    <article className="disponibilidad-card" role="article" aria-label="información de la disponibilidad">
      <header className="disponibilidad-card-header">
        <p className="disponibilidad-time">
          <AccessTimeIcon fontSize="small" />
          {disponibilidad.horaDesde} - {disponibilidad.horaHasta}
        </p>
        <menu className="disponibilidad-buttons"> 
          <li>
          <IconButton
            aria-label="modificar disponibilidad"
            size="small"
            onClick={() => navigate(`/disponibilidad/modificar/${disponibilidad.id}`, { state: { disponibilidad } })}
          >
            <EditIcon className="icon-edit" fontSize="small" />
          </IconButton>
          </li>
          <li>
          <IconButton
            aria-label="eliminar disponibilidad"
            size="small"
            onClick={() => navigate('/servicios/modificar')}
          >
            <DeleteIcon className="icon-delete" fontSize="small" />
          </IconButton>
          </li>
        </menu>
      </header>

      <adress className="disponibilidad-sede">
        <LocalHospitalIcon className="sede-icon" />
        <p className="sede-nombre">{disponibilidad.sede.nombre}</p>
      </adress>
      <address className="disponibilidad-direccion">
        <RoomIcon fontSize="small" className="dir-icon" />
        <p>{disponibilidad.sede.direccion}</p>
      </address>
    </article>
  );
};

export default DisponibilidadItem; 