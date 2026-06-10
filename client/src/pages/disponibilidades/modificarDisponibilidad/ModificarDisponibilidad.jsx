import './ModificarDisponibilidad.css'
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';

const ModificarDisponibilidad = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { state } = useLocation();
    const disp = state?.disponibilidad;

    const formatHora = (hora) => {
        if (!hora) return '';
        const [h, m] = hora.split(':');
        return `${h.padStart(2, '0')}:${m.padStart(2, '0')}`;
    };

    const [form, setForm] = useState({
        diaSemana: disp?.diaSemana || '',
        horaDesde: formatHora(disp?.horaDesde),
        horaHasta: formatHora(disp?.horaHasta),
        sede: disp?.sede?.nombre || '',
        direccion: disp?.sede?.direccion || ''
    });

    return (
        <Card className='modificar-container'>
            <CardContent>
                <h2 className='modificar-titulo'>Modificar disponibilidad</h2>

                <form className='modificar-form'>
                    <label className="form-label">Día</label>
                    <select
                        className="form-select"
                        value={form.diaSemana}
                        onChange={(e) => setForm({ ...form, diaSemana: e.target.value })}
                    >
                        <option value="">Seleccioná un día</option>
                        <option>Lunes</option>
                        <option>Martes</option>
                        <option>Miercoles</option>
                        <option>Jueves</option>
                        <option>Viernes</option>
                        <option>Sabado</option>
                        <option>Domingo</option>
                    </select>

                    <label className="form-label">Hora desde</label>
                    <input type="time" className="form-control" value={form.horaDesde}
                        onChange={(e) => setForm({ ...form, horaDesde: e.target.value })} />

                    <label className="form-label">Hora hasta</label>
                    <input type="time" className="form-control" value={form.horaHasta}
                        onChange={(e) => setForm({ ...form, horaHasta: e.target.value })} />

                    <label className="form-label">Sede</label>
                    <input type="text" className="form-control" value={form.sede}
                        onChange={(e) => setForm({ ...form, sede: e.target.value })} />

                    <label className="form-label">Dirección</label>
                    <input type="text" className="form-control" value={form.direccion}
                        onChange={(e) => setForm({ ...form, direccion: e.target.value })} />

                    <div className='modificar-buttons'>
                        <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/medico/disponibilidad')}>Cancelar</button>
                        <button type="button" className="btn btn-danger" onClick={() => navigate('/medico/disponibilidad')}>Guardar</button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
};

export default ModificarDisponibilidad;
