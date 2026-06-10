import React from "react";
import './ServiciosItem.css'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import { useNavigate } from 'react-router-dom';
import PracticaItem from "../../practica-item/PracticaItem";
import Accordion from 'react-bootstrap/Accordion';

const ServiciosItem = ({especialidad,  practicas}) => { 
  const navigate = useNavigate();

  return (
    <Card className='servicios-card'  role="region" aria-label="especialidad">
      <h2 className='especialidad-info'>{especialidad.nombre}</h2>

      <CardContent className='servicios-content' aria-label="prácticas de la especialidad">
            <Accordion alwaysOpen>
              {practicas.map((p, index) => (
                <PracticaItem key={p.id} practica={p} eventKey={String(index)} />
              ))}
            </Accordion>
      </CardContent>
    </Card>
    );
  
}; 

export default ServiciosItem; 