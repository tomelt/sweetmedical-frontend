import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Disponibilidades.css'
import { getDisponibilidades } from '../../mockdata/disponibilidadesMock';
import DisponibilidadPorDia from '../../components/disponibilidades-dias/DisponibilidadPorDia';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AddIcon from '@mui/icons-material/Add';
import Fab from '@mui/material/Fab';

const Disponibilidades = () => {
    const navigate = useNavigate();
    const dias = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"];
    const [disponibilidades, setDisponibilidades] = useState([]);

    useEffect(() => {
        getDisponibilidades().then((data) => {
            setDisponibilidades(data);
        })
    }, [])

    return (
        <div className="disponibilidades-page">
            <header className="disp-header">
                <h1 className="disp-header-title">
                    <CalendarMonthIcon style={{ color: '#378ADD' }} />
                    Mis disponibilidades
                </h1>
            </header>

            <main className="disponibilidades" role="main" aria-label="disponibilidades del médico">
                {dias.map((dia) => {
                    const dispDelDia = disponibilidades.filter(d => d.diaSemana === dia);
                    if (dispDelDia.length === 0) return null;
                    return (
                        <DisponibilidadPorDia key={dia} dia={dia} disponibilidades={dispDelDia} />
                    );
                })}

                <Fab
                    className="fab-agregar"
                    aria-label="agregar disponibilidad"
                    onClick={() => navigate('/servicios/modificar')}
                >
                    <AddIcon />
                </Fab>
            </main>
        </div>
    );
};

export default Disponibilidades;