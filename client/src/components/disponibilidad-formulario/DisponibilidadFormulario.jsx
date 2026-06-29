import './DisponibilidadFormulario.css'
import { DIAS_SEMANA } from '../../utils/diasSemana';
import EstadoMensaje from '../estadoMensaje/EstadoMensaje';

const DisponibilidadFormulario = ({ form, setForm, sedes, error, puedeGuardar, onGuardar, onCancelar }) => {
    return (
        <>
            {error && <EstadoMensaje tipo="error" mensaje={error} />}

            <form className='modificar-form'>
                <label className="form-label">Día</label>
                <select
                    className="form-select"
                    value={form.diaSemana}
                    onChange={(e) => setForm({ ...form, diaSemana: e.target.value })}
                >
                    <option value="">Seleccioná un día</option>
                    {DIAS_SEMANA.map((dia) => (
                        <option key={dia} value={dia}>{dia}</option>
                    ))}
                </select>

                <label className="form-label">Hora desde</label>
                <input
                    type="time"
                    className="form-control"
                    value={form.horaDesde}
                    onChange={(e) => setForm({ ...form, horaDesde: e.target.value })}
                />

                <label className="form-label">Hora hasta</label>
                <input
                    type="time"
                    className="form-control"
                    value={form.horaHasta}
                    onChange={(e) => setForm({ ...form, horaHasta: e.target.value })}
                />

                <label className="form-label">Sede</label>
                <select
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
                    <button type="button" className="btn btn-primary" onClick={onGuardar} disabled={!puedeGuardar}>
                        Guardar
                    </button>
                </div>
            </form>
        </>
    );
};

export default DisponibilidadFormulario;