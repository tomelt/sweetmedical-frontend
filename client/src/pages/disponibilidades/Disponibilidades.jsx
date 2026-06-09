import React, { useEffect, useState } from 'react';
import './Disponibilidades.css'
import { getDisponibilidades } from '../../mockdata/disponibilidadesMock';
import DisponibilidadPorDia from '../../components/disponibilidades-dias/DisponibilidadPorDia';
import Theme from './Theme';
import { ThemeProvider } from "@mui/material/styles";
import Accordion from 'react-bootstrap/Accordion';

const Disponibilidades  = () => {
    const dias = [
    "Lunes", 
    "Martes",
    "Miercoles",
    "Jueves",
    "Viernes",
    "Sabado",
    "Domingo"
    ]

    const [disponibilidades, setDisponibilidades] = useState([]) 

    useEffect(() => {
       getDisponibilidades().then( (data) =>{
        setDisponibilidades(data);
       })  
    }, [])
    
    return (
        <ThemeProvider theme={Theme}>
            <div className='disponibilidades'>
                 <Accordion>
                    {dias.map((dia, index) => {
                        const dispDelDia = disponibilidades.filter((d) => d.diaSemana === dia)
                        if (dispDelDia.length === 0) return null;
                        return (
                        <DisponibilidadPorDia key={dia} dia={dia} disponibilidades={dispDelDia} eventKey={String(index)} />
                        )
                      
                    })}
                </Accordion>
            </div>
            </ThemeProvider>
    )
}

export default Disponibilidades;