import { Routes, Route, Navigate } from 'react-router-dom';
import { useAutenticacion } from './context/ContextoAutenticacion';
import Login from './pages/login/Login';
import Dashboard from './pages/dashboard/Dashboard';
import Disposicion from './components/disposicion/Disposicion';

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
      </Route>
    </Routes>
  );
}

export default App;
