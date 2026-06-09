import React, { useEffect, useState } from 'react';
import './Disponibilidades.css'
import { getDisponibilidades } from '../../mockdata/disponibilidadesMock';
import DisponibilidadItem from '../../components/disponibilidad-item/disponibilidadItem';
import Theme from './Theme';
import { ThemeProvider } from "@mui/material/styles";
import Stack from "@mui/material/Stack";

const Disponibilidades  = () => {
    const [disponibilidades, setDisponibilidades] = useState([]) 

    useEffect(() => {
       getDisponibilidades().then( (data) =>{
        setDisponibilidades(data);
       })  
    }, [])
    
    return (
        <ThemeProvider theme={Theme}>
            <div className='disponibilidades'>
            <Stack spacing={2}>
            {disponibilidades.map((disponibilidad) => (
            <DisponibilidadItem disponibilidad={disponibilidad}/>
            ))}
            </Stack>
            </div>
            </ThemeProvider>
    )
}

export default Disponibilidades;