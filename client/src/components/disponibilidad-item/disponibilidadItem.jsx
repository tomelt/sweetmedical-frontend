import './disponibilidadItem.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deleteDisponibilidad } from '../../services/disponibilidadesService';
import { useDisponibilidades } from '../../context/DisponibilidadesContext';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import DomainIcon from '@mui/icons-material/Domain';
import RoomIcon from '@mui/icons-material/Room';
import IconButton from '@mui/material/IconButton';
import Popup from '../popup/Popup';
import EstadoMensaje from '../estadoMensaje/EstadoMensaje';
import { mensajeDeError } from '../../utils/erroresUtils';

const DisponibilidadItem = ({ disponibilidad }) => {

  const { medicoId, fetchDisponibilidades } = useDisponibilidades();
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [popupOpen, setPopupOpen] = useState(false)

  const handlerDelete = () => {
    deleteDisponibilidad(medicoId, disponibilidad.id)
      .then(() => fetchDisponibilidades())
      .then(() => navigate('/medico/disponibilidad'))
      .catch((err) => setError(mensajeDeError(err, 'No pudimos eliminar la disponibilidad. Intentá más tarde.')))
      .finally(() => setPopupOpen(false));
  }

  return (
    <>
      <article className="disponibilidad-card"
        aria-label={`Disponibilidad ${disponibilidad.horaDesde} - ${disponibilidad.horaHasta}, ${disponibilidad.sede.nombre}`}
      >
        <header className="disponibilidad-card-header">
          <div className="disponibilidad-time">
            <AccessTimeIcon className="disp-icon" fontSize="small" aria-hidden="true"/>
            <p className="horario">
              {disponibilidad.horaDesde} - {disponibilidad.horaHasta}
            </p>
          </div>
          <menu className="disponibilidad-buttons"  aria-label="Acciones de disponibilidad">
            <li>
              <IconButton
                aria-label="modificar disponibilidad"
                size="small"
                onClick={() => navigate(`/medico/disponibilidad/modificar/${disponibilidad.id}`, { state: { disponibilidad } })}
              >
                <EditIcon className="icon-edit" fontSize="small" aria-hidden="true"/>
              </IconButton>
            </li>
            <li>
              <IconButton
                aria-label="eliminar disponibilidad"
                size="small"
                onClick={() => setPopupOpen(true)}
              >
                <DeleteIcon className="icon-delete" fontSize="small" aria-hidden="true" />
              </IconButton>
            </li>
          </menu>
        </header>

        <address className="disponibilidad-sede">
          <DomainIcon className="disp-icon" aria-hidden="true"/>
          <p className="sede-nombre">{disponibilidad.sede.nombre}</p>
        </address>
        <address className="disponibilidad-direccion">
          <RoomIcon fontSize="small" className="disp-icon" aria-hidden="true"/>
          <p>{disponibilidad.sede.direccion}</p>
        </address>

        {error && (<EstadoMensaje tipo="error" mensaje={error} />)}

      </article>


      <Popup
        open={popupOpen}
        title="Eliminar diponibilidad"
        message={`Confirme que desea eliminar esta disponibilidad. Los turnos ya reservados no se verán afectados, pero no se podrán reservar nuevos turnos en este horario.`}
        confirmText="Eliminar"
        onConfirm={handlerDelete}
        onCancel={() => setPopupOpen(false)}
      />
    </>
  );
};

export default DisponibilidadItem; 