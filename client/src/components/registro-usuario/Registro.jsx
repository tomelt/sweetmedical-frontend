import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAutenticacion } from '../../context/ContextoAutenticacion';
import './Registro.css';

const Registro = () => {
  const navigate = useNavigate();
  const { iniciarSesion } = useAutenticacion();
  
  const [formData, setFormData] = useState({
    nombreUsuario: '',
    contrasenia: '',
    confirmarContrasenia: '',
    rol: 'paciente',
    dni: '',
    nombre: '',
    apellido: '',
    obraSocial: '',
    plan: '',
    matricula: '',
    especialidades: []
  });
  
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [cargando, setCargando] = useState(false);
  const [exito, setExito] = useState(false);

  // Validación local (opcional, para feedback instantáneo)
  const validarFormularioLocal = () => {
    const nuevosErrores = {};
    
    if (!formData.nombreUsuario.trim()) {
      nuevosErrores.nombreUsuario = 'El nombre de usuario es obligatorio';
    } else if (formData.nombreUsuario.length < 3) {
      nuevosErrores.nombreUsuario = 'El nombre de usuario debe tener al menos 3 caracteres';
    }
    
    if (!formData.contrasenia) {
      nuevosErrores.contrasenia = 'La contraseña es obligatoria';
    } else if (formData.contrasenia.length < 4) {
      nuevosErrores.contrasenia = 'La contraseña debe tener al menos 4 caracteres';
    }
    
    if (formData.contrasenia !== formData.confirmarContrasenia) {
      nuevosErrores.confirmarContrasenia = 'Las contraseñas no coinciden';
    }

    if (formData.rol === 'paciente') {
      if (!formData.dni.trim()) {
        nuevosErrores.dni = 'El DNI es obligatorio';
      } else if (!/^\d{7,8}$/.test(formData.dni)) {
        nuevosErrores.dni = 'El DNI debe tener 7 u 8 dígitos';
      }
      if (!formData.nombre.trim()) {
        nuevosErrores.nombre = 'El nombre es obligatorio';
      }
      if (!formData.apellido.trim()) {
        nuevosErrores.apellido = 'El apellido es obligatorio';
      }
        if (!formData.obraSocial.trim()) {
            nuevosErrores.obraSocial = 'La obra social es obligatoria';
        }

        if (!formData.plan.trim()) {
            nuevosErrores.plan = 'El plan es obligatorio';
        }
    }

    if (formData.rol === 'medico') {
      if (!formData.matricula.trim()) {
        nuevosErrores.matricula = 'La matrícula es obligatoria';
      } else if (!/^\d{4,8}$/.test(formData.matricula)) {
        nuevosErrores.matricula = 'La matrícula debe tener entre 4 y 8 dígitos';
      }
      if (!formData.nombre.trim()) {
        nuevosErrores.nombre = 'El nombre es obligatorio';
      }
    }
    
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error del campo al escribir
    if (errores[name]) {
      setErrores(prev => ({ ...prev, [name]: '' }));
    }
    setErrorGeneral('');
  };

const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validarFormularioLocal()) {
        return;
    }

    setCargando(true);
    setErrorGeneral('');
    setErrores({});

    try {
        const payload = {
            nombreUsuario: formData.nombreUsuario,
            contrasenia: formData.contrasenia,
            rol: formData.rol,
            nombre: formData.nombre
        };

        if (formData.rol === 'paciente') {
            payload.dni = formData.dni;
            payload.apellido = formData.apellido;
            if (formData.obraSocial) payload.obraSocial = formData.obraSocial;
            if (formData.plan) payload.plan = formData.plan;
        }

        if (formData.rol === 'medico') {
            payload.matricula = formData.matricula;
        }

        const response = await fetch('http://localhost:3000/usuario', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (!response.ok) {
            // ✅ Manejar errores de validación (errores por campo)
            if (data.errores) {
                setErrores(data.errores);
                // Si hay un error general, mostrarlo
                if (data.error) {
                    setErrorGeneral(data.error);
                }
                return;
            }
            
            // ✅ Manejar errores específicos del backend
            if (data.error) {
                // Error de nombre de usuario duplicado
                if (data.error.includes('nombre de usuario ya está en uso') || 
                    data.error.includes('ya está en uso')) {
                    setErrores({ nombreUsuario: data.error });
                    setErrorGeneral('Ese nombre de usuario ya está en uso. Por favor, elegí otro.');
                }
                // Error de matrícula duplicada (para médicos)
                else if (data.error.includes('matrícula') && data.error.includes('en uso')) {
                    setErrores({ matricula: data.error });
                    setErrorGeneral('Esa matrícula ya está registrada. Verificá los datos.');
                }
                // Error de DNI duplicado (para pacientes)
                else if (data.error.includes('DNI') && data.error.includes('en uso')) {
                    setErrores({ dni: data.error });
                    setErrorGeneral('Ese DNI ya está registrado. Verificá los datos.');
                }
                // Otros errores
                else {
                    setErrorGeneral(data.error);
                }
                return;
            }
            
            // Si no hay mensaje específico
            throw new Error(data.message || 'Error al crear el usuario');
        }

        if (data.token) {
            await iniciarSesion(formData.nombreUsuario, formData.contrasenia);
            setExito(true);
            
            setTimeout(() => {
                navigate('/dashboard');
            }, 2000);
        }

    } catch (error) {
        console.error('Error al registrar:', error);
        setErrorGeneral(error.message || 'Ocurrió un error al crear el usuario.');
    } finally {
        setCargando(false);
    }
};

  const volverALogin = () => {
    navigate('/');
  };

  return (
    <main className="registro-pagina">
      <section className="registro-panel-izquierdo">
        <div className="registro-marca">
          <figure className="registro-logo" aria-hidden="true">
            <svg width="48" height="48" viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">
              <rect width="32" height="32" rx="8" fill="#dc2626" />
              <path
                d="M16 6C10.477 6 6 10.477 6 16s4.477 10 10 10 10-4.477 10-10S21.523 6 16 6zm0 2c4.418 0 8 3.582 8 8s-3.582 8-8 8-8-3.582-8-8 3.582-8 8-8z"
                fill="white"
                opacity="0.3"
              />
              <circle cx="16" cy="16" r="2" fill="white" />
            </svg>
          </figure>
          <h1 className="registro-marca-titulo">Sweet Medical</h1>
          <p className="registro-marca-subtitulo">
            Creá tu cuenta y comenzá a gestionar tus turnos médicos de forma simple y rápida.
          </p>
        </div>
        <span className="registro-circulo-decorativo-1" aria-hidden="true" />
        <span className="registro-circulo-decorativo-2" aria-hidden="true" />
      </section>

      <section className="registro-panel-derecho">
        <form className="registro-formulario" onSubmit={handleSubmit} noValidate>
          <header className="registro-formulario-encabezado">
            <h2 className="registro-formulario-titulo">Crear Usuario</h2>
            <p className="registro-formulario-subtitulo">Completá los datos para registrarte</p>
          </header>

          {errorGeneral && (
            <p className="registro-error-general" role="alert">
              {errorGeneral}
            </p>
          )}

          {exito && (
            <p className="registro-exito" role="alert">
              ✅ Usuario creado exitosamente Redirigiendo...
            </p>
          )}

          <fieldset className="registro-campo">
            <label htmlFor="nombreUsuario">Usuario</label>
            <input
              id="nombreUsuario"
              type="text"
              name="nombreUsuario"
              className={`registro-entrada ${errores.nombreUsuario ? 'registro-entrada-error' : ''}`}
              placeholder="Nombre de usuario"
              value={formData.nombreUsuario}
              onChange={handleChange}
              disabled={cargando}
              autoFocus
            />
            {errores.nombreUsuario && (
              <p className="registro-error-campo">{errores.nombreUsuario}</p>
            )}
          </fieldset>

          <fieldset className="registro-campo">
            <label htmlFor="rol">Tipo de Usuario</label>
            <select
              id="rol"
              name="rol"
              className="registro-select"
              value={formData.rol}
              onChange={handleChange}
              disabled={cargando}
            >
              <option value="paciente">Paciente</option>
              <option value="medico">Médico</option>
            </select>
          </fieldset>

          <fieldset className="registro-campo">
            <label htmlFor="nombre">Nombre</label>
            <input
              id="nombre"
              type="text"
              name="nombre"
              className={`registro-entrada ${errores.nombre ? 'registro-entrada-error' : ''}`}
              placeholder="Tu nombre"
              value={formData.nombre}
              onChange={handleChange}
              disabled={cargando}
            />
            {errores.nombre && (
              <p className="registro-error-campo">{errores.nombre}</p>
            )}
          </fieldset>

          {formData.rol === 'paciente' && (
            <>
              <fieldset className="registro-campo">
                <label htmlFor="apellido">Apellido</label>
                <input
                  id="apellido"
                  type="text"
                  name="apellido"
                  className={`registro-entrada ${errores.apellido ? 'registro-entrada-error' : ''}`}
                  placeholder="Tu apellido"
                  value={formData.apellido}
                  onChange={handleChange}
                  disabled={cargando}
                />
                {errores.apellido && (
                  <p className="registro-error-campo">{errores.apellido}</p>
                )}
              </fieldset>

              <fieldset className="registro-campo">
                <label htmlFor="dni">DNI</label>
                <input
                  id="dni"
                  type="text"
                  name="dni"
                  className={`registro-entrada ${errores.dni ? 'registro-entrada-error' : ''}`}
                  placeholder="12345678"
                  value={formData.dni}
                  onChange={handleChange}
                  disabled={cargando}
                />
                {errores.dni && (
                  <p className="registro-error-campo">{errores.dni}</p>
                )}
              </fieldset>

                <fieldset className="registro-campo">
                    <label htmlFor="obraSocial">Obra Social</label>
                    <input
                        id="obraSocial"
                        type="text"
                        name="obraSocial"
                        className={`registro-entrada ${errores.obraSocial ? 'registro-entrada-error' : ''}`}
                        placeholder="Ej: Swiss Medical"
                        value={formData.obraSocial}
                        onChange={handleChange}
                        disabled={cargando}
                        required  // ✅ Agregar required
                    />
                    {errores.obraSocial && (
                        <p className="registro-error-campo">{errores.obraSocial}</p>
                    )}
                </fieldset>

                    <fieldset className="registro-campo">
                        <label htmlFor="plan">Plan</label>
                        <input
                            id="plan"
                            type="text"
                            name="plan"
                            className={`registro-entrada ${errores.plan ? 'registro-entrada-error' : ''}`}
                            placeholder="Ej: 423"
                            value={formData.plan}
                            onChange={handleChange}
                            disabled={cargando}
                            required  // ✅ Agregar required
                        />
                        {errores.plan && (
                            <p className="registro-error-campo">{errores.plan}</p>
                        )}
                    </fieldset>
            </>
          )}

          {formData.rol === 'medico' && (
            <>
              <fieldset className="registro-campo">
                <label htmlFor="matricula">Matrícula</label>
                <input
                  id="matricula"
                  type="text"
                  name="matricula"
                  className={`registro-entrada ${errores.matricula ? 'registro-entrada-error' : ''}`}
                  placeholder="1234567"
                  value={formData.matricula}
                  onChange={handleChange}
                  disabled={cargando}
                />
                {errores.matricula && (
                  <p className="registro-error-campo">{errores.matricula}</p>
                )}
              </fieldset>
            </>
          )}

          <fieldset className="registro-campo">
            <label htmlFor="contrasenia">Contraseña</label>
            <input
              id="contrasenia"
              type="password"
              name="contrasenia"
              className={`registro-entrada ${errores.contrasenia ? 'registro-entrada-error' : ''}`}
              placeholder="Tu contraseña"
              value={formData.contrasenia}
              onChange={handleChange}
              disabled={cargando}
            />
            {errores.contrasenia && (
              <p className="registro-error-campo">{errores.contrasenia}</p>
            )}
          </fieldset>

          <fieldset className="registro-campo">
            <label htmlFor="confirmarContrasenia">Confirmar Contraseña</label>
            <input
              id="confirmarContrasenia"
              type="password"
              name="confirmarContrasenia"
              className={`registro-entrada ${errores.confirmarContrasenia ? 'registro-entrada-error' : ''}`}
              placeholder="Confirmá tu contraseña"
              value={formData.confirmarContrasenia}
              onChange={handleChange}
              disabled={cargando}
            />
            {errores.confirmarContrasenia && (
              <p className="registro-error-campo">{errores.confirmarContrasenia}</p>
            )}
          </fieldset>

          <button
            type="submit"
            className="registro-boton-enviar"
            disabled={cargando}
          >
            {cargando ? 'Creando...' : 'Crear Usuario'}
          </button>

          <button
            type="button"
            className="registro-boton-volver"
            onClick={volverALogin}
            disabled={cargando}
          >
            Volver al Login
          </button>
        </form>
      </section>
    </main>
  );
};

export default Registro;