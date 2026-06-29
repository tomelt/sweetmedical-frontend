import "./PracticaItem.css"
import { useNavigate } from "react-router-dom"
import { useState } from "react"
import AccessTimeIcon from "@mui/icons-material/AccessTime"
import AttachMoneyIcon from "@mui/icons-material/AttachMoney"
import QrCodeIcon from "@mui/icons-material/QrCode"
import IconButton from "@mui/material/IconButton"
import EditIcon from "@mui/icons-material/Edit"
import DeleteIcon from "@mui/icons-material/Delete"
import { deletePractica } from "../../services/serviciosService"
import { useServicios } from "../../context/ServiciosContext"
import Popup from "../popup/Popup"
import EstadoMensaje from "../estadoMensaje/EstadoMensaje"

const PracticaItem = ({ practica }) => {
    const navigate = useNavigate()
    const { medicoId, fetchPracticasMedico } = useServicios()
    const [error, setError] = useState(null);
    const [popupOpen, setPopupOpen] = useState(false)

    const handleEliminar = () => {
        deletePractica(medicoId, practica._id)
            .then(() => fetchPracticasMedico())
            .catch((err) => {
                if (err.tipo === 'conexion' || err.status >= 500) {
                    setError('No pudimos eliminar la práctica.');
                } else {
                    setError(err.message);
                }
            })
            .finally(() => setPopupOpen(false))
    };

    return (
        <>
            <article className="practica-card" role="listitem" aria-label={practica.nombre}>
                <h3 className="practica-nombre">{practica.nombre}</h3>

                <dl className="practica-info">
                    <div className="practica-info-row">
                        <QrCodeIcon fontSize="small" aria-hidden="true" />
                        <dt className="sr-only">Código</dt>
                        <dd>Código: {practica.codigo}</dd>
                    </div>
                    <div className="practica-info-row">
                        <AccessTimeIcon fontSize="small" aria-hidden="true" />
                        <dt className="sr-only">Duración</dt>
                        <dd>Duración: {practica.duracionTurnoEnMins} min</dd>
                    </div>
                    <div className="practica-info-row">
                        <AttachMoneyIcon fontSize="small" aria-hidden="true" />
                        <dt className="sr-only">Costo</dt>
                        <dd>Costo: ${practica.costo}</dd>
                    </div>
                </dl>
                
                {error && <EstadoMensaje tipo="error" mensaje={error} />}

                <footer className="practica-actions">
                    <IconButton
                        aria-label={`Editar ${practica.nombre}`}
                        size="small"
                        onClick={() => navigate(`/medico/servicios/practica/modificar`, { state: { practica } })}
                    >
                        <EditIcon className="icon-edit" fontSize="small" />
                    </IconButton>
                    <IconButton
                        aria-label={`Eliminar ${practica.nombre}`}
                        size="small"
                        onClick={() => setPopupOpen(true)}
                    >
                        <DeleteIcon className="icon-delete" fontSize="small" />
                    </IconButton>
                </footer>
            </article>

            <Popup
                open={popupOpen}
                title="Eliminar práctica"
                message={`Confirme que desea eliminar la práctica ${practica.nombre}. Los turnos ya reservados no se verán afectados, pero no se podrán reservar nuevos turnos para esta práctica.`}
                confirmText="Eliminar"
                onConfirm={handleEliminar}
                onCancel={() => setPopupOpen(false)}
            />
        </>
    )
}

export default PracticaItem