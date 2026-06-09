import { Routes, Route, Navigate } from 'react-router-dom';
import { useAutenticacion } from './context/ContextoAutenticacion';
import Login from './pages/login/Login';
import Dashboard from './pages/dashboard/Dashboard';
import Perfil from './pages/perfil/Perfil';
import Notificaciones from './pages/notificaciones/Notificaciones';
import Pacientes from './pages/medico-pacientes/Pacientes';
import Disposicion from './components/disposicion/Disposicion';
import Disponibilidades from './pages/disponibilidades/Disponibilidades';
import Servicios from './pages/servicios/Servicios';
import 'bootstrap/dist/css/bootstrap.min.css';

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
        <Route path="/medico/pacientes" element={<Pacientes />} />
        <Route path="/medico/disponibilidad" element={<Disponibilidades />} />
        <Route path="/medico/servicios" element={<Servicios/>} />
      </Route>
    </Routes>
  );
}

export default App;
