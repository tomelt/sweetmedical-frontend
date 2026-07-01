import { useState } from 'react';
import { ESTADOS_TURNO } from '../../../mockdata/agendaMock';
import './AgendaTurnoItem.css';

function formatearHora(fechaYHora) {
  return new Date(fechaYHora).toLocaleTimeString('es-AR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function obtenerTextoEstado(estado) {
  const textos = {
    DISPONIBLE: 'Disponible',
    RESERVADO: 'Reservado',
    CONFIRMADO: 'Confirmado',
    CANCELADO: 'Cancelado',
    REALIZADO: 'Realizado',
  };

  return textos[estado] || estado;
}

function faltaMenosDeUnaHora(fechaYHora) {
  const diferenciaHoras = (new Date(fechaYHora).getTime() - Date.now()) / (1000 * 60 * 60);
  return diferenciaHoras < 1;
}

function AgendaTurnoItem({ turno, onConfirmarTurno, onMarcarRealizado, onCancelarTurno, onCancelacionBloqueada }) {
  const [confirmarCancelacion, setConfirmarCancelacion] = useState(false);
  const [motivo, setMotivo] = useState('');
  const motivoValido = motivo.trim().length >= 15;

  const estaFinalizado =
    turno.estado === ESTADOS_TURNO.REALIZADO ||
    turno.estado === ESTADOS_TURNO.CANCELADO;

  const puedeMarcarRealizado =
    turno.estado === ESTADOS_TURNO.CONFIRMADO;

  const puedeConfirmar =
    turno.estado === ESTADOS_TURNO.RESERVADO;

function handleClickCancelar() {
    if (faltaMenosDeUnaHora(turno.fechaYHora)) {
      onCancelacionBloqueada('No se puede cancelar: falta menos de 1 hora para el turno.');
      return;
    }
    setConfirmarCancelacion(true);
  }

  const horaInicio = formatearHora(turno.fechaYHora);
  const horaFin = formatearHora(
    new Date(turno.fechaYHora).getTime() + (turno.duracionTurnoEnMins ?? 0) * 60 * 1000
  );
return (
      <li className="agenda-turno"
        aria-label={`Turno de ${turno.paciente} a las ${horaInicio}`}
      >
        <section className="agenda-horario" aria-label="Horario del turno">
          <strong>{horaInicio}</strong>
          <span>{horaFin}</span>
        </section>

        <section className="agenda-turno-contenido">
          <header className="agenda-turno-cabecera">
            <h3>{turno.paciente}</h3>
            <span className={`agenda-estado agenda-estado-${turno.estado}`} >
              {obtenerTextoEstado(turno.estado)}
            </span>
          </header>

          <p className="agenda-servicio">{turno.servicio}</p>
          <p className="agenda-detalle">
            DNI {turno.documento} · {turno.sede}
          </p>
          <p className="agenda-motivo">Motivo: {turno.motivo}</p>
        </section>

        <section
          className="agenda-acciones"
          aria-label={`Acciones para el turno de ${turno.paciente}`}
        >
          {!confirmarCancelacion && (
            <>
              <button
                type="button"
                className="agenda-boton agenda-boton-confirmar"
                onClick={() => onConfirmarTurno(turno.id)}
                disabled={!puedeConfirmar}
                aria-disabled={!puedeConfirmar}
              >
                Confirmar
              </button>

              <button
                type="button"
                className="agenda-boton agenda-boton-realizar"
                onClick={() => onMarcarRealizado(turno.id)}
                disabled={!puedeMarcarRealizado}
                aria-disabled={!puedeMarcarRealizado}
              >
                Realizado
              </button>
            </>
          )}

          {confirmarCancelacion ? (
            <div className="agenda-confirmar-cancelacion">
              <span className="agenda-confirmar-texto">¿Cancelar este turno?</span>
              <textarea
                className="agenda-motivo-input"
                placeholder="Describí el motivo de la cancelación (mínimo 15 caracteres)"
                value={motivo}
                onChange={(e) => setMotivo(e.target.value)}
                rows={3}
                aria-label="Motivo de cancelación"
              />
              {motivo.length > 0 && !motivoValido && (
                <span className="agenda-motivo-error">
                  Mínimo 15 caracteres ({motivo.trim().length}/15)
                </span>
              )}
              <div className="agenda-confirmar-botones">
                <button
                  type="button"
                  className="agenda-boton agenda-boton-cancelar"
                  onClick={() => {
                    onCancelarTurno(turno.id, motivo);
                    setConfirmarCancelacion(false);
                    setMotivo('');
                  }}
                  disabled={!motivoValido}
                  aria-disabled={!motivoValido}
                >
                  Sí, cancelar
                </button>
                <button
                  type="button"
                  className="agenda-boton agenda-boton-volver"
                  onClick={() => {
                    setConfirmarCancelacion(false);
                    setMotivo('');
                  }}
                >
                  Volver
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              className="agenda-boton agenda-boton-cancelar"
              onClick={handleClickCancelar}
              disabled={estaFinalizado}
              aria-disabled={estaFinalizado}
            >
              Cancelar
            </button>
          )}
        </section>
      </li>
    );
  }
export default AgendaTurnoItem;