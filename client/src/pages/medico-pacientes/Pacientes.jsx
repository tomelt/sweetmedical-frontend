import React from 'react';
import { User, Calendar, Clock, MapPin, FileText, Search } from 'lucide-react';
import useBusquedaPacientes from '../../hooks/useBusquedaPacientes';
import CampoBusqueda from '../../components/campo-busqueda/CampoBusqueda';
import EstadoVacio from '../../components/estado-vacio/EstadoVacio';
import Tarjeta from '../../components/tarjeta/Tarjeta';
import './Pacientes.css';

const CLASES_ESTADO = {
  REALIZADO: 'pacientes-estado-realizado',
  CONFIRMADO: 'pacientes-estado-confirmado',
  RESERVADO: 'pacientes-estado-reservado',
  CANCELADO: 'pacientes-estado-cancelado',
};

const ETIQUETAS_ESTADO = {
  REALIZADO: 'Realizado',
  CONFIRMADO: 'Confirmado',
  RESERVADO: 'Reservado',
  CANCELADO: 'Cancelado',
};

const Pacientes = () => {
  const { busqueda, buscar, resultados, seleccionado, historial, cargando, seleccionarPaciente } = useBusquedaPacientes();

  return (
    <main className="pacientes-pagina">
      <header className="pacientes-encabezado">
        <h1 className="pacientes-titulo">Historial de Pacientes</h1>
        <p className="pacientes-subtitulo">Consultá el historial de turnos de tus pacientes</p>
      </header>

      <Tarjeta>
        <CampoBusqueda
          id="buscar-paciente"
          etiqueta="Buscar paciente por nombre o DNI"
          placeholder="Ej: María García o 30.123.456"
          valor={busqueda}
          alCambiar={buscar}
        />
        {busqueda.length > 0 && (
          <ul className="pacientes-resultados" aria-label="Resultados de búsqueda">
            {resultados.length === 0 ? (
              <li className="pacientes-sin-resultados">
                No se encontraron pacientes con ese criterio.
              </li>
            ) : (
              resultados.map((paciente) => (
                <li key={paciente._id ?? paciente.id}>
                  <button
                    className={`pacientes-resultado-item ${seleccionado?._id === paciente._id ? 'pacientes-resultado-activo' : ''}`}
                    onClick={() => seleccionarPaciente(paciente)}
                    aria-label={`Ver historial de ${paciente.nombre} ${paciente.apellido}, DNI ${paciente.dni}`}
                    aria-pressed={seleccionado?._id === paciente._id}
                  >
                    <figure className="pacientes-resultado-avatar" aria-hidden="true">
                      <User size={18} aria-hidden="true" />
                    </figure>
                    <div className="pacientes-resultado-info">
                      <p className="pacientes-resultado-nombre">{paciente.nombre} {paciente.apellido}</p>
                      <p className="pacientes-resultado-detalle">
                        DNI: {paciente.dni}
                      </p>
                    </div>
                  </button>
                </li>
              ))
            )}
          </ul>
        )}
      </Tarjeta>

      {cargando && (
        <p aria-live="polite" aria-busy="true">Cargando historial...</p>
      )}

      {seleccionado && !cargando && (
        <section
          className="pacientes-historial"
          aria-label={`Historial de ${seleccionado.nombre} ${seleccionado.apellido}`}
        >
          <header className="pacientes-historial-encabezado">
            <FileText size={16} aria-hidden="true" />
            <h3 className="pacientes-historial-titulo">
              Historial de {seleccionado.nombre} {seleccionado.apellido}
            </h3>
          </header>
          {historial.length === 0 ? (
            <EstadoVacio
              icono={Calendar}
              titulo="Sin historial"
              descripcion="Este paciente no tiene turnos registrados."
            />
          ) : (
            <ul className="pacientes-turnos">
              {historial.map((turno) => (
                <li key={turno.id} className="pacientes-turno" aria-label={`Turno de ${turno.especialidad} el ${new Date(turno.fechaYHora).toLocaleDateString('es-AR')}`}>
                  <div className="pacientes-turno-fecha">
                    <span className="pacientes-turno-dato">
                      <Calendar size={12} aria-hidden="true" />
                      <time dateTime={turno.fechaYHora}>
                        {new Date(turno.fechaYHora).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                      </time>
                    </span>
                    <span className="pacientes-turno-dato">
                      <Clock size={12} aria-hidden="true" />
                      <time dateTime={turno.fechaYHora}>
                        {new Date(turno.fechaYHora).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}
                      </time>
                    </span>
                  </div>
                  <div className="pacientes-turno-info">
                    <p className="pacientes-turno-especialidad">{turno.especialidad}</p>
                    <p className="pacientes-turno-sede">
                      <MapPin size={12} aria-hidden="true" />
                      {turno.sede?.nombre ?? turno.sede}
                    </p>
                    {turno.notas && <p className="pacientes-turno-notas">{turno.notas}</p>}
                  </div>
                  <span
                    className={`pacientes-estado ${CLASES_ESTADO[turno.estado] || ''}`}
                    aria-label={`Estado: ${ETIQUETAS_ESTADO[turno.estado] || turno.estado}`}
                  >
                    {ETIQUETAS_ESTADO[turno.estado] || turno.estado}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {!seleccionado && busqueda.length === 0 && (
        <EstadoVacio
          icono={Search}
          titulo="Buscá un paciente"
          descripcion="Escribí el nombre o DNI de un paciente para consultar su historial de turnos."
        />
      )}
    </main>
  );
};

export default Pacientes;
