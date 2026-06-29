import React, { createContext, useContext, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import { iniciarSesionServicio } from '../services/autenticacionService.js';

const ContextoAutenticacion = createContext();

export function ProveedorAutenticacion({ children }) {
    const [usuario, setUsuario] = useState(() => {
        const token = localStorage.getItem('token');
        if (!token) return null;
        try {
            const p = jwtDecode(token);
            return p.exp * 1000 < Date.now() ? null : p;
        } catch { return null; }
    });

    const iniciarSesion = (nombreUsuario, contrasena) => {
        return iniciarSesionServicio(nombreUsuario, contrasena)
            .then((token) => {
                localStorage.setItem('token', token);
                const usuarioDecodificado = jwtDecode(token);
                setUsuario(usuarioDecodificado);
                return usuarioDecodificado;
            });
    };

    const cerrarSesion = () => {
        localStorage.removeItem('token');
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