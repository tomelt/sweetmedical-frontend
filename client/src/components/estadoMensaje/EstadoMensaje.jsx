import './EstadoMensaje.css';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutlineOutlined';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

const EstadoMensaje = ({ tipo, mensaje }) => {
  const config = {
    error: {
      icono: <ErrorOutlineIcon aria-hidden="true" />,
      clase: 'estado-error',
    },
    vacio: {
      icono: <InfoOutlinedIcon aria-hidden="true" />,
      clase: 'estado-vacio',
    },
  };

  const { icono, clase } = config[tipo];

  return (
    <aside className={`estado-mensaje ${clase}`} role={tipo === 'error' ? 'alert' : 'status'}>
      <span className="estado-icono">{icono}</span>
      <p>{mensaje}</p>
    </aside>
  );
};

export default EstadoMensaje;