import React, { useEffect, useState } from 'react';
import './Disponibilidades.css'
import { getDisponibilidades } from '../../mockdata/disponibilidadesMock';
import DisponibilidadPorDia from '../../components/disponibilidades-dias/DisponibilidadPorDia';
import { ThemeProvider } from "@mui/material/styles";
import Accordion from 'react-bootstrap/Accordion';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import { Navigate, useNavigate } from 'react-router-dom';
const Disponibilidades = () => {
    const navigate = useNavigate()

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
        getDisponibilidades().then((data) => {
            setDisponibilidades(data);
        })
    }, [])

    return (
        <div className='disponibilidades' role="main" aria-label="disponibilidades del médico">
            <Accordion aria-label="disponibilidades agrupadas por día">
                {dias.map((dia, index) => {
                    const dispDelDia = disponibilidades.filter((d) => d.diaSemana === dia)
                    if (dispDelDia.length === 0) return null;
                    return (
                        <DisponibilidadPorDia key={dia} dia={dia} disponibilidades={dispDelDia} eventKey={String(index)} />
                    )

                })}
            </Accordion>

            <Fab className='fab-agregar'  aria-label="agregar disponibilidad" onClick={() => navigate(`/servicios/modificar`)}>
                <AddIcon />
            </Fab>
        </div>
    )
}

export default Disponibilidades;