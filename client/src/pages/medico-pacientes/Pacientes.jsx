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

const Pacientes = () => {
  const { busqueda, buscar, resultados, seleccionado, historial, cargando, seleccionarPaciente } = useBusquedaPacientes();

  return (
    <article className="pacientes-pagina">
      <header className="pacientes-encabezado">
        <h1 className="pacientes-titulo">Historial de Pacientes</h1>
        <p className="pacientes-subtitulo">Consultá el historial de turnos de tus pacientes</p>
      </header>

      <Tarjeta>
        <CampoBusqueda id="buscar-paciente" etiqueta="Buscar paciente por nombre o DNI" placeholder="Ej: María García o 30.123.456" valor={busqueda} alCambiar={buscar} />
        {busqueda.length > 0 && (
          <ul className="pacientes-resultados">
            {resultados.length === 0 ? (
              <li className="pacientes-sin-resultados">No se encontraron pacientes con ese criterio.</li>
            ) : (
              resultados.map((paciente) => (
                <li key={paciente.id}>
                  <button className={`pacientes-resultado-item ${seleccionado?.id === paciente.id ? 'pacientes-resultado-activo' : ''}`} onClick={() => seleccionarPaciente(paciente)} aria-label={`Ver historial de ${paciente.nombre} ${paciente.apellido}`}>
                    <figure className="pacientes-resultado-avatar" aria-hidden="true"><User size={18} /></figure>
                    <section className="pacientes-resultado-info">
                      <p className="pacientes-resultado-nombre">{paciente.nombre} {paciente.apellido}</p>
                      <p className="pacientes-resultado-detalle">DNI: {paciente.dni} · {paciente.obraSocial} - {paciente.plan}</p>
                    </section>
                  </button>
                </li>
              ))
            )}
          </ul>
        )}
      </Tarjeta>

      {cargando && <p>Cargando historial...</p>}

      {seleccionado && !cargando && (
        <section className="pacientes-historial">
          <header className="pacientes-historial-encabezado">
            <FileText size={16} aria-hidden="true" />
            <h3 className="pacientes-historial-titulo">Historial de {seleccionado.nombre} {seleccionado.apellido}</h3>
          </header>
          {historial.length === 0 ? (
            <EstadoVacio icono={Calendar} titulo="Sin historial" descripcion="Este paciente no tiene turnos registrados." />
          ) : (
            <ul className="pacientes-turnos">
              {historial.map((turno) => (
                <li key={turno.id} className="pacientes-turno">
                  <aside className="pacientes-turno-fecha">
                    <span className="pacientes-turno-dato"><Calendar size={12} aria-hidden="true" />{new Date(turno.fechaHora).toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' })}</span>
                    <span className="pacientes-turno-dato"><Clock size={12} aria-hidden="true" />{new Date(turno.fechaHora).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}</span>
                  </aside>
                  <section className="pacientes-turno-info">
                    <p className="pacientes-turno-especialidad">{turno.especialidad}</p>
                    <p className="pacientes-turno-sede"><MapPin size={12} aria-hidden="true" />{turno.sede}</p>
                    {turno.notas && <p className="pacientes-turno-notas">{turno.notas}</p>}
                  </section>
                  <span className={`pacientes-estado ${CLASES_ESTADO[turno.estado] || ''}`}>{turno.estado}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {!seleccionado && busqueda.length === 0 && (
        <EstadoVacio icono={Search} titulo="Buscá un paciente" descripcion="Escribí el nombre o DNI de un paciente para consultar su historial de turnos." />
      )}
    </article>
  );
};

export default Pacientes;
