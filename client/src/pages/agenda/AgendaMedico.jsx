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
  confirmarTurnoAgenda,
} from '../../services/agendaService';
import './AgendaMedico.css';
import { useAutenticacion } from '../../context/ContextoAutenticacion';
import Toast from '../../components/toast/Toast';


function formatearFecha(fecha) {
  return new Date(fecha).toLocaleDateString('es-AR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
function obtenerClaveFecha(fechaYHora) {
  const d = new Date(fechaYHora);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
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
  const [toastVisible, setToastVisible] = useState(false);
  const [tipoToast, setTipoToast] = useState('exito');
  const [error, setError] = useState(null);
  const { perfil, usuario } = useAutenticacion();
  const medicoId = perfil?._id;

  useEffect(() => {
    if (!medicoId) return;
    obtenerAgendaMedico(medicoId)
      .then((datos) => {
        setTurnos(datos);
        setCargando(false);
      })
      .catch(() => {
        setError('No se pudo cargar la agenda.');
        setCargando(false);
      });
  }, [medicoId]);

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
    const grupos = turnosFiltrados.reduce((acumulador, turno) => {
      const clave = obtenerClaveFecha(turno.fechaYHora);
      if (!acumulador[clave]) {
        acumulador[clave] = { clave, fechaYHora: turno.fechaYHora, turnos: [] };
      }
      acumulador[clave].turnos.push(turno);
      return acumulador;
    }, {});

    return Object.values(grupos).sort(
      (a, b) => new Date(a.fechaYHora) - new Date(b.fechaYHora)
    );
  }, [turnosFiltrados]);

  const cantidadConfirmados = turnos.filter(
    (turno) => turno.estado === ESTADOS_TURNO.CONFIRMADO
  ).length;

  const cantidadReservados = turnos.filter(
    (turno) => turno.estado === ESTADOS_TURNO.RESERVADO
  ).length;

  function confirmarTurno(idTurno) {
    confirmarTurnoAgenda(idTurno, usuario?.id)
      .then((respuesta) => {
        setTurnos((turnosActuales) =>
          turnosActuales.map((turno) => {
            if (turno.id === idTurno) {
              return { ...turno, estado: respuesta.estado };
            }
            return turno;
          })
        );
        setTipoToast('exito');
        setMensaje('Turno confirmado.');
        setToastVisible(true);
      })
      .catch((error) => {
        setTipoToast('error');
        setMensaje(error.response?.data?.error || 'No se pudo confirmar el turno.');
        setToastVisible(true);
      });
  }

  function marcarRealizado(idTurno) {
    marcarTurnoRealizado(idTurno, usuario?.id)
      .then((respuesta) => {
        setTurnos((turnosActuales) =>
          turnosActuales.map((turno) => {
            if (turno.id === idTurno) {
              return { ...turno, estado: respuesta.estado };
            }
            return turno;
          })
        );
        setTipoToast('exito');
        setMensaje('Turno marcado como realizado.');
        setToastVisible(true);
      })
      .catch((error) => {
        setTipoToast('error');
        setMensaje(error.response?.data?.error || 'No se pudo marcar el turno como realizado.');
        setToastVisible(true);
      });
  }

function cancelarTurno(idTurno, motivo) {
    cancelarTurnoAgenda(idTurno, usuario?.id, motivo)
      .then((respuesta) => {
        setTurnos((turnosActuales) =>
          turnosActuales.map((turno) => {
            if (turno.id === idTurno) {
              return { ...turno, estado: respuesta.estado };
            }
            return turno;
          })
        );
        setTipoToast('exito');
        setMensaje('Turno cancelado.');
        setToastVisible(true);
      })
      .catch((error) => {
        setTipoToast('error');
        setMensaje(error.message || 'No se puede cancelar el turno con menos de una hora de anticipación.');
        setToastVisible(true);
      });
  }

  function mostrarErrorCancelacion(mensaje) {
    setTipoToast('error');
    setMensaje(mensaje);
    setToastVisible(true);
  }

  return (
    <article className="agenda-pagina">
      <Toast
        mensaje={mensaje}
        visible={toastVisible}
        onClose={() => setToastVisible(false)}
        tipo={tipoToast}
      />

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

      {error && (
        <p className="agenda-alerta agenda-error" role="alert">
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
        <section className="agenda-cargando" aria-live="polite">
          <span className="agenda-spinner" aria-hidden="true" />
          <p>Cargando agenda...</p>
        </section>
      ) : turnosPorFecha.length === 0 ? (
        <section className="agenda-vacia" aria-live="polite">
          <XCircle size={44} aria-hidden="true" />
          <h2>No hay turnos para mostrar</h2>
          <p>Probá cambiar los filtros o revisá la agenda más tarde.</p>
        </section>
      ) : (
        <section className="agenda-listado" aria-label="Listado de turnos">
          {turnosPorFecha.map((grupo) => (
            <AgendaDia
              key={grupo.clave}
              fechaFormateada={formatearFecha(grupo.fechaYHora)}
              turnos={grupo.turnos}
              onConfirmarTurno={confirmarTurno}
              onMarcarRealizado={marcarRealizado}
              onCancelarTurno={cancelarTurno}
              onCancelacionBloqueada={mostrarErrorCancelacion}
            />
          ))}
        </section>
      )}
    </article>
  );
}

export default AgendaMedico;