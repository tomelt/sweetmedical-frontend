import React from 'react';
import { Bell, Mail } from 'lucide-react';
import useNotificaciones from '../../hooks/useNotificaciones';
import EstadoVacio from '../../components/estado-vacio/EstadoVacio';
import { formatearFecha } from '../../utils';
import './Notificaciones.css';

const Notificaciones = () => {
    const { notificaciones, noLeidas, marcarComoLeida, marcarTodasComoLeidas } = useNotificaciones();

    return (
        <main className="notificaciones-pagina">
            <header className="notificaciones-encabezado">
                <section className="notificaciones-titulo-grupo" aria-label="Título y contador de notificaciones">
                    <h1 className="notificaciones-titulo">Notificaciones</h1>
                    {noLeidas > 0 && (
                        <span
                            className="notificaciones-contador"
                            aria-label={`${noLeidas} notificaciones sin leer`}
                        >
                            {noLeidas}
                        </span>
                    )}
                </section>
                {noLeidas > 0 && (
                    <button
                        className="notificaciones-boton-leer"
                        onClick={marcarTodasComoLeidas}
                        aria-label="Marcar todas las notificaciones como leídas"
                    >
                        Marcar todas como leídas
                    </button>
                )}
            </header>
            {notificaciones.length === 0 ? (
                <EstadoVacio
                    icono={Bell}
                    titulo="Sin notificaciones"
                    descripcion="No tenés notificaciones por el momento."
                />
            ) : (
                <div className="notificaciones-lista" aria-live="polite">
                    <ul className="notificaciones-items">
                        {notificaciones.map((notificacion) => (
                            <li
                                key={notificacion.id}
                                className={`notificaciones-item ${!notificacion.leida ? 'notificaciones-item-nueva' : ''}`}
                                onClick={() => marcarComoLeida(notificacion.id)}
                                role="button"
                                tabIndex={0}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        marcarComoLeida(notificacion.id);
                                    }
                                }}
                                aria-label={`${notificacion.leida ? 'Leída' : 'No leída'}: ${notificacion.mensaje}`}
                            >
                                <figure className="notificaciones-item-icono" aria-hidden="true">
                                    <Mail size={20} aria-hidden="true" />
                                </figure>
                                <section className="notificaciones-item-contenido">
                                    <header className="notificaciones-item-cabecera">
                                        <h3 className="notificaciones-item-remitente">
                                            {notificacion.remitente?.nombreUsuario || notificacion.remitente}
                                        </h3>
                                        <time
                                            className="notificaciones-item-fecha"
                                            dateTime={notificacion.fechaHoraCreacion}
                                        >
                                            {formatearFecha(notificacion.fechaHoraCreacion)}
                                        </time>
                                    </header>
                                    <p className="notificaciones-item-mensaje">{notificacion.mensaje}</p>
                                    {notificacion.fechaHoraLeida && (
                                        <p className="notificaciones-item-leida">
                                            Leída el {formatearFecha(notificacion.fechaHoraLeida)}
                                        </p>
                                    )}
                                </section>
                                {!notificacion.leida && (
                                    <span className="notificaciones-punto-nuevo" aria-hidden="true" />
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </main>
    );
};

export default Notificaciones;