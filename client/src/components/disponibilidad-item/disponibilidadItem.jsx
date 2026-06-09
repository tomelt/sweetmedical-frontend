import './disponibilidadItem.css'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import {Link } from "react-router-dom"
import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';

const DisponibilidadItem = ({disponibilidad}) => {
    const navigate = useNavigate();
    
    return (
    <Card className='disponibilidad-card'>
      <CardContent className='disponibilidad-content'>
        <div className='disponibilidad-info'>
            <p> {disponibilidad.diaSemana}</p>
            <p> {disponibilidad.horaDesde} - {disponibilidad.horaHasta} </p>
            <p> {disponibilidad.sede.nombre}, {disponibilidad.sede.direccion} </p>
        </div> 
       <div className='disponibilidad-buttons'>
            <Button variant="outlined" onClick={() => navigate(`/disponibilidad/modificar/${disponibilidad.id}`)}>Modificar</Button>
            <Button variant="outlined" onClick={() => navigate(`/disponibilidad/eliminar/${disponibilidad.id}`)}>Eliminar</Button>
        </div>
      </CardContent>
    </Card>
    );
}; 

export default DisponibilidadItem; 