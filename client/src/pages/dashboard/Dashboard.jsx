import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Clock, Bell, Stethoscope, Users, ShoppingCart } from 'lucide-react';
import { useAutenticacion } from '../../context/ContextoAutenticacion';
import { obtenerSaludo } from '../../utils';
import './Dashboard.css';

const TARJETAS_PACIENTE = [
  { ruta: '/turnos', icono: Search, titulo: 'Buscar Turnos', descripcion: 'Encontrá profesionales y reservá turnos según tu cobertura', color: '#dc2626' },
  { ruta: '/mis-turnos', icono: Calendar, titulo: 'Mis Turnos', descripcion: 'Consultá tu historial y turnos próximos', color: '#2563eb' },
  { ruta: '/carrito', icono: ShoppingCart, titulo: 'Preselección', descripcion: 'Revisá los turnos que preseleccionaste', color: '#059669' },
  { ruta: '/notificaciones', icono: Bell, titulo: 'Notificaciones', descripcion: 'Revisá tus notificaciones pendientes', color: '#d97706' },
];

const TARJETAS_MEDICO = [
  { ruta: '/medico/agenda', icono: Calendar, titulo: 'Mi Agenda', descripcion: 'Consultá y gestioná tus turnos del día', color: '#dc2626' },
  { ruta: '/medico/disponibilidad', icono: Clock, titulo: 'Disponibilidad', descripcion: 'Configurá tus horarios de atención', color: '#2563eb' },
  { ruta: '/medico/servicios', icono: Stethoscope, titulo: 'Servicios', descripcion: 'Administrá tus especialidades y prácticas', color: '#059669' },
  { ruta: '/medico/pacientes', icono: Users, titulo: 'Pacientes', descripcion: 'Consultá el historial de tus pacientes', color: '#7c3aed' },
  { ruta: '/notificaciones', icono: Bell, titulo: 'Notificaciones', descripcion: 'Revisá tus notificaciones pendientes', color: '#d97706' },
];

const Dashboard = () => {
    const { usuario, perfil, esMedico } = useAutenticacion();
    const tarjetas = esMedico ? TARJETAS_MEDICO : TARJETAS_PACIENTE;
    const nombre = perfil?.nombre || usuario?.nombre;

    return (
        <main className="dashboard-pagina">
            <header className="dashboard-encabezado">
                <h1 className="dashboard-saludo">
                    {obtenerSaludo()}, {nombre}
                </h1>
                <p className="dashboard-subtitulo">
                    {esMedico
                        ? 'Panel de profesional médico'
                        : 'Gestioná tus turnos médicos de forma simple'}
                </p>
            </header>
            <nav className="dashboard-grilla" aria-label="Accesos rápidos">
                {tarjetas.map((tarjeta) => {
                    const Icono = tarjeta.icono;
                    return (
                        <Link key={tarjeta.ruta} to={tarjeta.ruta} className="dashboard-tarjeta" aria-label={`${tarjeta.titulo}: ${tarjeta.descripcion}`}>
                            <figure
                                className="dashboard-tarjeta-icono"
                                style={{ background: `${tarjeta.color}12`, color: tarjeta.color }}
                                aria-hidden="true"
                            >
                                <Icono size={24} aria-hidden="true" />
                            </figure>
                            <h3 className="dashboard-tarjeta-titulo">{tarjeta.titulo}</h3>
                            <p className="dashboard-tarjeta-descripcion">{tarjeta.descripcion}</p>
                            <span className="dashboard-tarjeta-flecha" aria-hidden="true">→</span>
                        </Link>
                    );
                })}
            </nav>
        </main>
    );
};

export default Dashboard;