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
  const etiqueta = ETIQUETA_ESTADO[turno.estado] || { texto: turno.estado, clase: '' };
  const esCancelable =
    (turno.estado === 'RESERVADO' || turno.estado === 'CONFIRMADO') &&
    new Date(turno.fechaHora) >= new Date();

  return (
    <div className={`turno-card ${turno.estado.toLowerCase()}`} aria-label={`Turno con Dr/a. ${turno.medico.nombre} ${turno.medico.apellido}, ${turno.practica.nombre}`}>
      <div className="turno-card-encabezado">
        <div className="turno-medico-info">
          <span className="turno-medico-nombre">
            Dr/a. {turno.medico.nombre} {turno.medico.apellido}
          </span>
          <span className="turno-especialidad">{turno.medico.especialidad}</span>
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
          <span className="turno-detalle-valor">{formatearFecha(turno.fechaHora)}</span>
        </div>
        <div className="turno-detalle-fila">
          <span className="turno-detalle-label">Sede</span>
          <span className="turno-detalle-valor">{turno.sede.nombre}</span>
        </div>
        <div className="turno-detalle-fila">
          <span className="turno-detalle-label">Costo</span>
          <span className="turno-detalle-valor turno-costo">
            ${turno.costo.toLocaleString('es-AR')}
          </span>
        </div>
      </div>

      {esCancelable && (
        <div className="turno-card-pie">
          {confirmar ? (
            <div className="turno-confirmar-cancelacion">
              <span className="turno-confirmar-texto">¿Cancelar este turno?</span>
              <div className="turno-confirmar-botones">
                <button
                  className="btn-cancelar-confirmar"
                  onClick={() => { onCancelar(turno.id); setConfirmar(false); }}
                  disabled={cancelando === turno.id}
                  aria-busy={cancelando === turno.id}
                  aria-label={`Confirmar cancelación del turno con ${turno.medico.nombre} ${turno.medico.apellido}`}
                >
                  {cancelando === turno.id ? 'Cancelando...' : 'Sí, cancelar'}
                </button>
                <button className="btn-cancelar-volver" onClick={() => setConfirmar(false)} aria-label="Volver sin cancelar el turno">
                  Volver
                </button>
              </div>
            </div>
          ) : (
            <button className="btn-cancelar-turno" onClick={() => setConfirmar(true)} aria-label={`Cancelar turno con Dr/a. ${turno.medico.nombre} ${turno.medico.apellido}`} >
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
  const { proximos, pasados, cancelados, cargando, error, cancelando, cancelarTurno } =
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
          {proximos.length > 0
            ? `Tenés ${proximos.length} turno${proximos.length > 1 ? 's' : ''} próximo${proximos.length > 1 ? 's' : ''}`
            : 'No tenés turnos próximos'}
        </p>
      </div>

      {error && <p className="turnos-error" role="alert">{error}</p>}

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
