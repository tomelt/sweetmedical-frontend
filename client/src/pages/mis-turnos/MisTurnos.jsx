import React, { useState } from 'react';
import { useAutenticacion } from '../../context/ContextoAutenticacion';
import useMisTurnos from '../../hooks/useMisTurnos';
import { formatearFecha } from '../../utils';
import './MisTurnos.css';

const ETIQUETA_ESTADO = {
  RESERVADO: { texto: 'Reservado', clase: 'estado-reservado' },
  CONFIRMADO: { texto: 'Confirmado', clase: 'estado-confirmado' },
  REALIZADO: { texto: 'Realizado', clase: 'estado-realizado' },
  CANCELADO: { texto: 'Cancelado', clase: 'estado-cancelado' },
};

function TarjetaTurno({ turno, onCancelar, cancelando }) {
  const [confirmar, setConfirmar] = useState(false);
  const [motivo, setMotivo] = useState('');
  const motivoValido = motivo.trim().length >= 15;
  const etiqueta = ETIQUETA_ESTADO[turno.estado] || { texto: turno.estado, clase: '' };
  const esCancelable =
    (turno.estado === 'RESERVADO' || turno.estado === 'CONFIRMADO') &&
    new Date(turno.fechaYHora) >= new Date();

  return (
    <div className={`turno-card ${turno.estado.toLowerCase()}`} aria-label={`Turno con ${turno.medico.nombre}, ${turno.practica.nombre}`}>
      <div className="turno-card-encabezado">
        <div className="turno-medico-info">
          <span className="turno-medico-nombre">{turno.medico.nombre}</span>
          <span className="turno-especialidad">{turno.medico.matricula}</span>
        </div>
        <span className={`turno-estado-badge ${etiqueta.clase}`}>{etiqueta.texto}</span>
      </div>

      <div className="turno-card-cuerpo">
        <div className="turno-detalle-fila">
          <span className="turno-detalle-label">Práctica</span>
          <span className="turno-detalle-valor">{turno.practica.nombre}</span>
        </div>
        <div className="turno-detalle-fila">
          <span className="turno-detalle-label">Fecha y hora</span>
          <span className="turno-detalle-valor">{formatearFecha(turno.fechaYHora)}</span>
        </div>
        <div className="turno-detalle-fila">
          <span className="turno-detalle-label">Sede</span>
          <span className="turno-detalle-valor">{turno.sede.nombre}</span>
        </div>
        <div className="turno-detalle-fila">
          <span className="turno-detalle-label">Costo</span>
          <span className="turno-detalle-valor turno-costo">
            {turno.costoConPlan === 0 ? 'Sin cargo' : `$${turno.costoConPlan.toLocaleString('es-AR')}`}
          </span>
        </div>
      </div>

      {esCancelable && (
        <div className="turno-card-pie">
          {confirmar ? (
            <div className="turno-confirmar-cancelacion">
              <span className="turno-confirmar-texto">¿Cancelar este turno?</span>
              <textarea
                className="turno-motivo-input"
                placeholder="Describí el motivo de la cancelación (mínimo 15 caracteres)"
                value={motivo}
                onChange={e => setMotivo(e.target.value)}
                rows={3}
                aria-label="Motivo de cancelación"
              />
              {motivo.length > 0 && !motivoValido && (
                <span className="turno-motivo-error">
                  Mínimo 15 caracteres ({motivo.trim().length}/15)
                </span>
              )}
              <div className="turno-confirmar-botones">
                <button
                  className="btn-cancelar-confirmar"
                  onClick={() => { onCancelar(turno.id, motivo); setConfirmar(false); setMotivo(''); }}
                  disabled={cancelando === turno.id || !motivoValido}
                  aria-busy={cancelando === turno.id}
                  aria-label={`Confirmar cancelación del turno con ${turno.medico.nombre}`}
                >
                  {cancelando === turno.id ? 'Cancelando...' : 'Sí, cancelar'}
                </button>
                <button className="btn-cancelar-volver" onClick={() => { setConfirmar(false); setMotivo(''); }} aria-label="Volver sin cancelar el turno">
                  Volver
                </button>
              </div>
            </div>
          ) : (
            <button className="btn-cancelar-turno" onClick={() => setConfirmar(true)} aria-label={`Cancelar turno con ${turno.medico.nombre}`}>
              Cancelar turno
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function SeccionTurnos({ titulo, turnos, onCancelar, cancelando, vacia }) {
  return (
    <section className="turnos-seccion" aria-label={`Turnos ${titulo.toLowerCase()}`}>
      <h2 className="turnos-seccion-titulo">{titulo}</h2>
      {turnos.length === 0 ? (
        <p className="turnos-seccion-vacia">{vacia}</p>
      ) : (
        <div className="turnos-lista">
          {turnos.map((turno) => (
            <TarjetaTurno
              key={turno.id}
              turno={turno}
              onCancelar={onCancelar}
              cancelando={cancelando}
            />
          ))}
        </div>
      )}
    </section>
  );
}

function MisTurnos() {
  const { usuario } = useAutenticacion();
  const { pendientes, proximos, pasados, cancelados, cargando, error, cancelando, cancelarTurno } =
    useMisTurnos(usuario?.id);

  if (cargando) {
    return (
      <div className="turnos-cargando" role="status" aria-label="Cargando turnos" aria-busy="true">
        <p>Cargando tus turnos...</p>
      </div>
    );
  }

  return (
    <div className="mis-turnos-contenedor" role="main">
      <div className="mis-turnos-encabezado" role="banner">
        <h1 className="mis-turnos-titulo">Mis turnos</h1>
        <p className="mis-turnos-subtitulo">
          {proximos.length + pendientes.length > 0
            ? `Tenés ${proximos.length + pendientes.length} turno${proximos.length + pendientes.length > 1 ? 's' : ''} activo${proximos.length + pendientes.length > 1 ? 's' : ''}`
            : 'No tenés turnos activos'}
        </p>
      </div>

      {error && <p className="turnos-error" role="alert">{error}</p>}

      <SeccionTurnos
        titulo="Pendientes"
        turnos={pendientes}
        onCancelar={cancelarTurno}
        cancelando={cancelando}
        vacia="No tenés turnos pendientes de confirmación."
      />
      <SeccionTurnos
        titulo="Próximos"
        turnos={proximos}
        onCancelar={cancelarTurno}
        cancelando={cancelando}
        vacia="No tenés turnos próximos."
      />
      <SeccionTurnos
        titulo="Realizados"
        turnos={pasados}
        onCancelar={cancelarTurno}
        cancelando={cancelando}
        vacia="Todavía no realizaste ningún turno."
      />
      <SeccionTurnos
        titulo="Cancelados"
        turnos={cancelados}
        onCancelar={cancelarTurno}
        cancelando={cancelando}
        vacia="No tenés turnos cancelados."
      />
    </div>
  );
}

export default MisTurnos;
