import React from "react"
import './DisponibilidadPorDia.css'
import DisponibilidadItem from "../disponibilidad-item/disponibilidadItem"
import Accordion from 'react-bootstrap/Accordion'

const DisponibilidadPorDia  = ({key, dia, disponibilidades, eventKey}) => {
    return(
         <Accordion.Item eventKey={eventKey} className="disponibilidad-grupo"  role="region" aria-label="disponibilidades del dia">
            <Accordion.Header className="disponibilidad-dia-titulo">
                {dia}
            </Accordion.Header>
            <Accordion.Body className="disponibilidad-body" aria-label="disponibilidad">
                {disponibilidades.map((disp) => (
                    <DisponibilidadItem key={disp.id} disponibilidad={disp} />
                ))}
            </Accordion.Body>
        </Accordion.Item>
    );
}

export default DisponibilidadPorDia