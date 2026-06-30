import React from "react"
import './DisponibilidadPorDia.css'
import DisponibilidadItem from "../disponibilidad-item/disponibilidadItem"
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';

const DisponibilidadPorDia = ({ dia, disponibilidades }) => {
    return (
        <section className="disponibilidad-grupo" aria-label={`disponibilidades del ${dia}`}>
            <header className="disponibilidad-dia-label">
                <h2 className="disponibilidad-dia-titulo">{dia}</h2>
                <CalendarMonthIcon className="disponibilidad-dia-icon" aria-hidden="true"/>
            </header>

            <ol className="disponibilidad-cards-row">
                {disponibilidades.map(disp => (
                    <li key={disp.id}>
                        <DisponibilidadItem disponibilidad={disp} />
                    </li>
                ))}
            </ol>
        </section>
    );
};

export default DisponibilidadPorDia