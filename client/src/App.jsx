import { Navigate, Route, Routes } from 'react-router-dom';
import AgendaMedico from './pages/agenda/AgendaMedico';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/medico/agenda" replace />} />
      <Route path="/medico/agenda" element={<AgendaMedico />} />
    </Routes>
  );
}

export default App;