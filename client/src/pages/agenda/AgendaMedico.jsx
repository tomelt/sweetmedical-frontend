import React, { useEffect, useMemo, useState } from 'react';
import { XCircle } from 'lucide-react';
import AgendaResumen from '../../components/agenda/agenda-resumen/AgendaResumen';
import AgendaFiltros from '../../components/agenda/agenda-filtros/AgendaFiltros';
import AgendaDia from '../../components/agenda/agenda-dia/AgendaDia';
import { ESTADOS_TURNO } from '../../mockdata/agendaMock';
import {
  cancelarTurnoAgenda,
  marcarTurnoRealizado,
  obtenerAgendaMedico,
} from '../../services/agendaService';
import './AgendaMedico.css';

function formatearFecha(fecha) {
  return new Date(fecha).toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',

  });
}

function normalizarTexto(texto) {
  return texto.toLowerCase().trim();
}

function AgendaMedico() {
  const [turnos, setTurnos] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [estadoSeleccionado, setEstadoSeleccionado] = useState('sin filtros');
  const [cargando, setCargando] = useState(true);
  const [mensaje, setMensaje] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    obtenerAgendaMedico()
      .then((datos) => {
        setTurnos(datos);
        setCargando(false);
      })
      .catch(() => {
        setError('No se pudo cargar la agenda.');
        setCargando(false);
      });
  }, []);

  // oculta los mensajes despues de 3 segundos
  useEffect(() => {
    if (!mensaje) {
      return;
    }
    const temporizador = setTimeout(() => {
      setMensaje(null);
    }, 3000);
    return () => clearTimeout(temporizador);
  }, [mensaje]);

  
  const turnosFiltrados = useMemo(() => {
    return turnos.filter((turno) => {
      const texto = normalizarTexto(busqueda);

      const coincideBusqueda =
        texto === '' ||
        normalizarTexto(turno.paciente).includes(texto) ||
        normalizarTexto(turno.servicio).includes(texto) ||
        normalizarTexto(turno.sede).includes(texto);

      const coincideEstado =
        estadoSeleccionado === 'sin filtros' ||
        turno.estado === estadoSeleccionado;

      return coincideBusqueda && coincideEstado;
    });
  }, [turnos, busqueda, estadoSeleccionado]);

  
    const turnosPorFecha = useMemo(() => {
    return turnosFiltrados.reduce((acumulador, turno) => {
      const grupoExistente = acumulador.find(
        (grupo) => grupo.fecha === turno.fecha
      );

      if (grupoExistente) {
        grupoExistente.turnos.push(turno);
      } else {
        acumulador.push({
          fecha: turno.fecha,
          turnos: [turno],
        });
      }
      return acumulador;
    }, []);
  }, [turnosFiltrados]);

  const cantidadConfirmados = turnos.filter(
    (turno) => turno.estado === ESTADOS_TURNO.CONFIRMADO
  ).length;

  const cantidadReservados = turnos.filter(
    (turno) => turno.estado === ESTADOS_TURNO.RESERVADO
  ).length;


  function marcarRealizado(idTurno) {
    marcarTurnoRealizado(idTurno).then((respuesta) => {
      setTurnos((turnosActuales) =>
        turnosActuales.map((turno) => {
          if (turno.id === idTurno) {
            return {
              ...turno,
              estado: respuesta.estado,
            };
          }

          return turno;
        })
      );

      setMensaje('Turno marcado como realizado.');
    });
  }

  function cancelarTurno(idTurno) {
    cancelarTurnoAgenda(idTurno).then((respuesta) => {
      setTurnos((turnosActuales) =>
        turnosActuales.map((turno) => {
          if (turno.id === idTurno) {
            return {
              ...turno,
              estado: respuesta.estado,
            };
          }

          return turno;
        })
      );

      setMensaje('Turno cancelado.');
    });
  }

  return (
    <article className="agenda-pagina">
      <header className="agenda-encabezado">
        <section>
          <p className="agenda-seccion">Panel del médico</p>

          <h1 className="agenda-titulo">Mi agenda</h1>

          <p className="agenda-descripcion">
            Consultá los turnos asignados, revisá su estado y gestioná la atención
            del día.
          </p>
        </section>
      </header>

      <AgendaResumen
        total={turnos.length}
        confirmados={cantidadConfirmados}
        reservados={cantidadReservados}
      />

      {mensaje && (
        <p
          className="agenda-alerta agenda-exito"
          role="status"
          aria-live="polite"
        >
          {mensaje}
        </p>
      )}

      {error && (
        <p
          className="agenda-alerta agenda-error"
          role="alert"
          aria-live="assertive"
        >
          {error}
        </p>
      )}

      <AgendaFiltros
        busqueda={busqueda}
        estadoSeleccionado={estadoSeleccionado}
        onCambiarBusqueda={setBusqueda}
        onCambiarEstado={setEstadoSeleccionado}
      />

      {cargando ? (
        <section
          className="agenda-cargando"
          aria-live="polite"
          aria-label="Cargando agenda"
        >
          <span
            className="agenda-spinner"
            aria-hidden="true"
          />

          <p>Cargando agenda...</p>
        </section>
      ) : turnosPorFecha.length === 0 ? (
        <section
          className="agenda-vacia"
          aria-live="polite"
          aria-label="Sin turnos disponibles"
        >
          <XCircle
            size={44}
            aria-hidden="true"
          />

          <h2>No hay turnos para mostrar</h2>

          <p>
            Probá cambiar los filtros o revisá la agenda más tarde.
          </p>
        </section>
      ) : (
        <section
          className="agenda-listado"
          aria-label="Listado de turnos"
        >
          {turnosPorFecha.map((grupo) => (
            <AgendaDia
              key={grupo.fecha}
              fechaFormateada={formatearFecha(grupo.fecha)}
              turnos={grupo.turnos}
              onMarcarRealizado={marcarRealizado}
              onCancelarTurno={cancelarTurno}
            />
          ))}
        </section>
      )}
    </article>
  );
}

export default AgendaMedico;