import React, { createContext, useContext, useState } from 'react';
import { iniciarSesionServicio } from '../services/autenticacionServicio';

const ContextoAutenticacion = createContext();

export function ProveedorAutenticacion({ children }) {
  const [usuario, setUsuario] = useState(null);

  const iniciarSesion = (nombreUsuario, contrasena) => {
    return iniciarSesionServicio(nombreUsuario, contrasena)
      .then((usuarioEncontrado) => {
        setUsuario(usuarioEncontrado);
        return usuarioEncontrado;
      });
  };

  const cerrarSesion = () => {
    setUsuario(null);
  };

  const estaAutenticado = !!usuario;
  const esMedico = usuario?.rol === 'medico';

  return (
    <ContextoAutenticacion.Provider
      value={{ usuario, iniciarSesion, cerrarSesion, estaAutenticado, esMedico }}
    >
      {children}
    </ContextoAutenticacion.Provider>
  );
}

export function useAutenticacion() {
  const contexto = useContext(ContextoAutenticacion);
  if (!contexto) {
    throw new Error('useAutenticacion debe usarse dentro de ProveedorAutenticacion');
  }
  return contexto;
}
