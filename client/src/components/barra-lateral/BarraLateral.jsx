import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search, Calendar, Clock, Bell, User, LogOut, Menu, X,
  Stethoscope, Users, Home, ClipboardList
} from 'lucide-react';
import { useAutenticacion } from '../../context/ContextoAutenticacion';
import { obtenerPrimerNombre } from '../../utils';
import { useCarrito } from '../../context/ContextoCarrito';
import { ShoppingCart } from 'lucide-react';
import './BarraLateral.css';

const ENLACES_PACIENTE = [
  { ruta: '/dashboard', etiqueta: 'Inicio', icono: Home },
  { ruta: '/turnos', etiqueta: 'Buscar Turnos', icono: Search },
  { ruta: '/mis-turnos', etiqueta: 'Mis Turnos', icono: Calendar },
  { ruta: '/reservas', etiqueta: 'Mis Reservas', icono: ClipboardList },
  { ruta: '/notificaciones', etiqueta: 'Notificaciones', icono: Bell },
  { ruta: '/perfil', etiqueta: 'Mi Perfil', icono: User },

  { ruta: '/carrito', etiqueta: 'Preselección', icono: ShoppingCart }
];

const ENLACES_MEDICO = [
  { ruta: '/dashboard', etiqueta: 'Inicio', icono: Home },
  { ruta: '/medico/agenda', etiqueta: 'Mi Agenda', icono: Calendar },
  { ruta: '/medico/disponibilidad', etiqueta: 'Disponibilidad', icono: Clock },
  { ruta: '/medico/servicios', etiqueta: 'Servicios', icono: Stethoscope },
  { ruta: '/medico/pacientes', etiqueta: 'Pacientes', icono: Users },
  { ruta: '/notificaciones', etiqueta: 'Notificaciones', icono: Bell },
  { ruta: '/perfil', etiqueta: 'Mi Perfil', icono: User }
];

const BarraLateral = () => {
  const { usuario, esMedico, cerrarSesion } = useAutenticacion();
  const ubicacion = useLocation();
  const navegar = useNavigate();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { items } = useCarrito();

  const enlaces = esMedico ? ENLACES_MEDICO : ENLACES_PACIENTE;

  const manejarCerrarSesion = () => {
    cerrarSesion();
    navegar('/');
  };

  return (
    <>
      <button
        className="barra-boton-mobile"
        onClick={() => setMenuAbierto(true)}
        aria-label="Abrir menú de navegación"
        aria-expanded={menuAbierto}
        aria-controls="barra-lateral-menu"
      >
        <Menu size={24} aria-hidden="true" />
      </button>

      {menuAbierto && (
        <div
          className="barra-overlay"
          onClick={() => setMenuAbierto(false)}
          aria-hidden="true"
        />
      )}

      <aside
        id="barra-lateral-menu"
        className={`barra-lateral ${menuAbierto ? 'barra-lateral-abierta' : ''}`}
      >

        <header className="barra-marca">
          <figure className="barra-logo" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">
              <rect width="32" height="32" rx="8" fill="#dc2626" />
              <path d="M16 6C10.477 6 6 10.477 6 16s4.477 10 10 10 10-4.477 10-10S21.523 6 16 6zm0 2c4.418 0 8 3.582 8 8s-3.582 8-8 8-8-3.582-8-8 3.582-8 8-8z" fill="white" opacity="0.3"/>
              <circle cx="16" cy="16" r="2" fill="white"/>
            </svg>
          </figure>
          <span className="barra-marca-texto">Sweet Medical</span>
          <button
            className="barra-boton-cerrar"
            onClick={() => setMenuAbierto(false)}
            aria-label="Cerrar menú de navegación"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <nav className="barra-navegacion" aria-label="Navegación principal">
          {enlaces.map((enlace) => {
            const Icono = enlace.icono;
            const estaActivo = ubicacion.pathname === enlace.ruta;
            const esCarrito = enlace.ruta === '/carrito';
            return (
                <Link
                    key={enlace.ruta}
                    to={enlace.ruta}
                    className={`barra-enlace ${estaActivo ? 'barra-enlace-activo' : ''}`}
                    onClick={() => setMenuAbierto(false)}
                    aria-current={estaActivo ? 'page' : undefined}
                >
                  <Icono size={18} aria-hidden="true" />
                  <span>{enlace.etiqueta}</span>
                  {esCarrito && items.length > 0 && (
                      <span style={{
                        background: '#dc2626',
                        color: 'white',
                        fontSize: '0.7rem',
                        padding: '1px 6px',
                        borderRadius: '9999px',
                        marginLeft: 'auto',
                        fontWeight: 600,
                      }}>
                        {items.length}
                      </span>
                  )}
                </Link>
            );
          })}
        </nav>

        <footer className="barra-usuario">
          <section className="barra-usuario-info">
            <span className="barra-avatar" aria-hidden="true">
              {usuario?.nombre?.charAt(0) || 'U'}
            </span>
            <article className="barra-usuario-detalles">
              <p className="barra-usuario-nombre">
                {obtenerPrimerNombre(usuario)}
              </p>
              <p className="barra-usuario-rol">
                {esMedico ? 'Profesional' : 'Paciente'}
              </p>
            </article>
          </section>
          <button
            className="barra-boton-logout"
            onClick={manejarCerrarSesion}
            aria-label="Cerrar sesión"
          >
            <LogOut size={18} aria-hidden="true" />
          </button>
        </footer>

      </aside>
    </>
  );
};

export default BarraLateral;
