import React from 'react';
import Accordion from 'react-bootstrap/Accordion';
import "./PracticaItem.css";

const PracticaItem = ({ practica, eventKey }) => {
    return (
        <Accordion.Item eventKey={eventKey} className="practica-item">
            <Accordion.Header className="practica-header">
                <span className="practica-nombre">{practica.nombre}</span>
            </Accordion.Header>
            <Accordion.Body className="practica-datos">
                <p className="practica-dato">Código: {practica.codigo}</p>
                <p className="practica-dato">Duración: {practica.duracionTurnoEnMins} min</p>
                <p className="practica-dato">Costo: ${practica.costo}</p>
            </Accordion.Body>
        </Accordion.Item>
    );
};

export default PracticaItem;