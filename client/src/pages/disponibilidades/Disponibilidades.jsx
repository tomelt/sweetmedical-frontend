import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Disponibilidades.css'
import { getDisponibilidades } from '../../mockdata/disponibilidadesMock';
import DisponibilidadPorDia from '../../components/disponibilidades-dias/DisponibilidadPorDia';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AddIcon from '@mui/icons-material/Add';
import IconButton from '@mui/material/IconButton';
import Skeleton from "../../components/disponibilidad-skeleton/Skeleton"
const Disponibilidades = () => {
    const navigate = useNavigate();
    const dias = ["Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado", "Domingo"];
    const [disponibilidades, setDisponibilidades] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getDisponibilidades().then((data) => {
            setDisponibilidades(data);
            setLoading(false);
        })
    }, [])

    return (
        <div className="disponibilidades-page">
            <header className="disp-header">
                <div className="disp-header-text">
                    <h1 className="disp-header-title">
                        Mis disponibilidades
                    </h1>
                    <p> Definí tus horarios de atención y configurá las sedes donde querés atender. </p>
                </div>
                <IconButton
                    className="disp-header-btn"
                    aria-label="agregar disponibilidad"
                    onClick={() => navigate('/servicios/modificar')}
                >
                    <AddIcon />
                </IconButton>
            </header>

            <main className="disponibilidades" role="main" aria-label="disponibilidades del médico">
                {
                    loading
                        ?
                        (<Skeleton />)
                        :
                        (dias.map((dia) => {
                            const dispDelDia = disponibilidades.filter(d => d.diaSemana === dia);
                            if (dispDelDia.length === 0) return null;
                            return (
                                <DisponibilidadPorDia key={dia} dia={dia} disponibilidades={dispDelDia} />
                            );
                        })
                        )
                }

            </main>
        </div>
    );
};

export default Disponibilidades;