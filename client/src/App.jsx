App.jsx

import { Routes, Route, Navigate, Outlet } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useAutenticacion } from './context/ContextoAutenticacion';
import Login from './pages/login/Login';
import Dashboard from './pages/dashboard/Dashboard';
import Perfil from './pages/perfil/Perfil';
import Notificaciones from './pages/notificaciones/Notificaciones';
import Pacientes from './pages/medico-pacientes/Pacientes';
import Disposicion from './components/disposicion/Disposicion';
import BuscarTurnos from './pages/buscador-turnos/BuscadorTurnos';
import Carrito from './pages/carrito/Carrito';
import Disponibilidades from './pages/disponibilidades/Disponibilidades';
import Servicios from './pages/servicios/Servicios';
import ModificarDisponibilidad from './pages/disponibilidades/modificarDisponibilidad/ModificarDisponibilidad';
import AgendaMedico from './pages/agenda/AgendaMedico';
import MisTurnos from './pages/mis-turnos/MisTurnos';
import NuevaDisponibilidad from './pages/disponibilidades/nuevaDisponibilidad/NuevaDisponibilidad';
import { DisponibilidadesProvider } from './context/DisponibilidadesContext';
import { ServiciosProvider } from './context/ServiciosContext';
import GestionarEspecialidades from './pages/servicios/gestionarEspecialidades/GestionarEspecialidades';
import ModificarPractica from './pages/servicios/modificarPractica/ModificarPractica';
import NuevaPractica from './pages/servicios/nuevaPractica/NuevaPractica';
import Registro from './components/registro-usuario/Registro';

function RutaProtegida({ children }) {
  const { estaAutenticado } = useAutenticacion();
  if (!estaAutenticado) {
    return <Navigate to="/" replace />;
  }
  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/registro" element={<Registro />} />  {/* REGISTRO */}
      <Route
        element={
          <RutaProtegida>
            <Disposicion />
          </RutaProtegida>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/notificaciones" element={<Notificaciones />} />
        <Route path="/mis-turnos" element={<MisTurnos />} />
        <Route path="/medico/pacientes" element={<Pacientes />} />
        <Route path="/turnos" element={<BuscarTurnos />} />
        <Route path="/carrito" element={<Carrito />} />
        <Route path="/medico/agenda" element={<AgendaMedico />} />

        <Route
          path="/medico/disponibilidad"
          element={
            <DisponibilidadesProvider>
              <Outlet />
            </DisponibilidadesProvider>
          }>
          <Route index element={<Disponibilidades />} />
          <Route path="nuevaDisponibilidad" element={<NuevaDisponibilidad />} />
          <Route path="modificar/:id" element={<ModificarDisponibilidad />} />
        </Route>

        <Route
          path="/medico/servicios"
          element={
            <ServiciosProvider>
              <Outlet />
            </ServiciosProvider>
          }
        >
          <Route index element={<Servicios />} />
          <Route path="nuevaEspecialidad" element={<GestionarEspecialidades />} />
          <Route path="nuevaPractica" element={<NuevaPractica />} />
          <Route path="practica/modificar" element={<ModificarPractica />} />
        </Route>

      </Route>
    </Routes>
  );
}

export default App;
