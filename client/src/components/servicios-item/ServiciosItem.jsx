import "./ServiciosItem.css"
import { useNavigate } from "react-router-dom"
import PracticaItem from "../practica-item/PracticaItem"
import Accordion from "react-bootstrap/Accordion"
import AddIcon from "@mui/icons-material/Add"

const ServiciosItem = ({ especialidad, practicas }) => {
  const navigate = useNavigate()

  return (
    <Accordion defaultActiveKey="0" className="especialidad-section">
      <Accordion.Item eventKey="0">
        <Accordion.Header as="header" className="especialidad-header">
          <span className="especialidad-nombre">{especialidad.nombre}</span>
        </Accordion.Header>

        <Accordion.Body>
          <div className="practicas-grid" role="list" aria-label={`Prácticas de ${especialidad.nombre}`}>
            {practicas.map((p) => (
              <PracticaItem key={p._id} practica={p} />
            ))}

            <button
              className="agregar-practica-card"
              aria-label={`Agregar práctica a ${especialidad.nombre}`}
              onClick={() => navigate(`/medico/servicios/nuevaPractica`, { state: { especialidadId: especialidad._id } })}
            >
              <div className="agregar-practica-icon" aria-hidden="true">
                <AddIcon fontSize="small" aria-hidden="true" />
              </div>
              <span>Agregar práctica</span>
            </button>
          </div>
        </Accordion.Body>
      </Accordion.Item>
    </Accordion>
  )
}

export default ServiciosItem