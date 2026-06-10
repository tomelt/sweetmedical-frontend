import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAutenticacion } from '../../context/ContextoAutenticacion';
import { camposVacios, crearTemporizador } from '../../utils';
import './Login.css';

const Login = () => {
  const [nombreUsuario, setNombreUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const navegar = useNavigate();
  const { iniciarSesion } = useAutenticacion();

  useEffect(() => {
    if (!error) return;

    const temporizador = crearTemporizador(() => setError(''), 4);
    return () => clearTimeout(temporizador);
  }, [error]);

  const manejarEnvio = (e) => {
    e.preventDefault();
    setError('');

    if (camposVacios(nombreUsuario, contrasena)) {
      setError('Por favor completá todos los campos');
      return;
    }

    setCargando(true);
    iniciarSesion(nombreUsuario, contrasena)
      .then(() => {
        navegar('/dashboard');
      })
      .catch((err) => {
        setError(err.message || 'Credenciales inválidas');
      })
      .finally(() => {
        setCargando(false);
      });
  };

  return (
    <main className="login-pagina">

      <section className="login-panel-izquierdo">
        <header className="login-marca">
          <figure className="login-logo" aria-label="Logo Sweet Medical">
            <svg width="48" height="48" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="#dc2626" />
              <path
                d="M16 6C10.477 6 6 10.477 6 16s4.477 10 10 10 10-4.477 10-10S21.523 6 16 6zm0 2c4.418 0 8 3.582 8 8s-3.582 8-8 8-8-3.582-8-8 3.582-8 8-8z"
                fill="white"
                opacity="0.3"
              />
              <circle cx="16" cy="16" r="2" fill="white" />
            </svg>
          </figure>
          <h1 className="login-marca-titulo">Sweet Medical</h1>
          <p className="login-marca-subtitulo">
            Tu plataforma de gestión de turnos médicos. Buscá profesionales,
            reservá turnos y gestioná tu salud de forma simple.
          </p>
        </header>
        <span className="login-circulo-decorativo-1" aria-hidden="true" />
        <span className="login-circulo-decorativo-2" aria-hidden="true" />
      </section>

      <section className="login-panel-derecho">
        <form className="login-formulario" onSubmit={manejarEnvio}>
          <header className="login-formulario-encabezado">
            <h2 className="login-formulario-titulo">Iniciar Sesión</h2>
            <p className="login-formulario-subtitulo">
              Ingresá tus credenciales para continuar
            </p>
          </header>

          <fieldset className="login-campo">
            <label htmlFor="usuario">Usuario</label>
            <input
              id="usuario"
              type="text"
              className="login-entrada"
              placeholder="Nombre de usuario"
              value={nombreUsuario}
              onChange={(e) => setNombreUsuario(e.target.value)}
              autoComplete="username"
              autoFocus
            />
          </fieldset>

          <fieldset className="login-campo">
            <label htmlFor="contrasena">Contraseña</label>
            <input
              id="contrasena"
              type="password"
              className="login-entrada"
              placeholder="Tu contraseña"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              autoComplete="current-password"
            />
          </fieldset>

          {error && <p className="login-error" role="alert">{error}</p>}

          <button
            type="submit"
            className="login-boton-enviar"
            disabled={cargando}
          >
            {cargando ? 'Ingresando...' : 'Ingresar'}
          </button>

          <footer className="login-credenciales-prueba">
            <p className="login-credenciales-titulo">Credenciales de prueba:</p>
            <p><strong>Paciente:</strong> paciente1 / 1234</p>
            <p><strong>Médico:</strong> medico1 / 1234</p>
          </footer>
        </form>
      </section>

    </main>
  );
};

export default Login;
