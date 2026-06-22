import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Disponibilidades.css'
// import { getDisponibilidades } from '../../mockdata/disponibilidadesMock';
import { getDisponibilidades } from '../../services/disponibilidadesService';
import DisponibilidadPorDia from '../../components/disponibilidades-dias/DisponibilidadPorDia';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AddIcon from '@mui/icons-material/Add';
import IconButton from '@mui/material/IconButton';
import Skeleton from "../../components/disponibilidad-skeleton/Skeleton"

const Disponibilidades = () => {
    
    //TODO: AVERIGUAR DE DONDE SACO EL MEDICO ID PARA QUE NO QUEDE HARCODEADO
    // POSIBLEMENTE UN CONTEXT QUE SE CREA CON EL LOGGIN
    const medicoId = '6a39a0e1273713e16856d5d8'
    //------------------------------------------------------------------------
    
    const navigate = useNavigate();
    const dias = ["LUNES", "MARTES", "MIERCOLES", "JUEVES", "VIERNES", "SABADO", "DOMINGO"];
    const [disponibilidades, setDisponibilidades] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getDisponibilidades(medicoId).then((data) => {
            setDisponibilidades(data);
        })    .catch((error) => {
            //TODO: VER QUE HACER CON LOS ERRORES
            // ACA SE TRATAN LOS 4XX Y 5XX??
            console.error("Error al cargar disponibilidades", error);
        })
        .finally(() => {
            setLoading(false);
        });
    }, [medicoId])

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
                    onClick={() => navigate('/medico/disponibilidad/nuevaDisponibilidad')}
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