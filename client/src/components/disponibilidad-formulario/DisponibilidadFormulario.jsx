import './DisponibilidadFormulario.css'
import { DIAS_SEMANA } from '../../utils/diasSemana';
import EstadoMensaje from '../estadoMensaje/EstadoMensaje';

const DisponibilidadFormulario = ({ form, setForm, sedes, error, puedeGuardar, onGuardar, onCancelar }) => {
    return (
        <>
            {error && <EstadoMensaje tipo="error" mensaje={error} />}

            <form className='modificar-form' aria-label="Formulario de disponibilidad">
                <label htmlFor="diaSemana" className="form-label">Día</label>
                <select
                    id="diaSemana"
                    className="form-select"
                    value={form.diaSemana}
                    onChange={(e) => setForm({ ...form, diaSemana: e.target.value })}
                >
                    <option value="">Seleccioná un día</option>
                    {DIAS_SEMANA.map((dia) => (
                        <option key={dia} value={dia}>{dia}</option>
                    ))}
                </select>

                <label htmlFor="horaDesde" className="form-label">Hora desde</label>
                <input
                    id="horaDesde"
                    type="time"
                    className="form-control"
                    value={form.horaDesde}
                    onChange={(e) => setForm({ ...form, horaDesde: e.target.value })}
                />

                <label htmlFor="horaHasta" className="form-label">Hora hasta</label>
                <input
                    id="horaHasta"
                    type="time"
                    className="form-control"
                    value={form.horaHasta}
                    onChange={(e) => setForm({ ...form, horaHasta: e.target.value })}
                />

                <label htmlFor="sede" className="form-label">Sede</label>
                <select
                    id="sede"
                    className="form-select"
                    value={form.sede}
                    onChange={(e) => setForm({ ...form, sede: e.target.value })}
                >
                    <option value="">Seleccioná una sede</option>
                    {sedes.map((sede) => (
                        <option key={sede._id} value={sede._id}>
                            {sede.nombre} - {sede.direccion}
                        </option>
                    ))}
                </select>

                <div className='modificar-buttons'>
                    <button type="button" className="btn btn-outline-secondary" onClick={onCancelar}>
                        Cancelar
                    </button>
                    <button type="button" className="btn btn-primary" onClick={onGuardar} disabled={!puedeGuardar} aria-disabled={!puedeGuardar}>
                        Guardar
                    </button>
                </div>
            </form>
        </>
    );
};

export default DisponibilidadFormulario;