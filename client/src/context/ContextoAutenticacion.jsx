import React, { createContext, useContext, useState } from 'react';
import { jwtDecode } from 'jwt-decode';
import axios from 'axios';
import { iniciarSesionServicio } from '../services/autenticacionService.js';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';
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

    const [perfil, setPerfil] = useState(() => {
        const perfilGuardado = localStorage.getItem('perfil');
        return perfilGuardado ? JSON.parse(perfilGuardado) : null;
    });

    const iniciarSesion = (nombreUsuario, contrasena) => {
        return iniciarSesionServicio(nombreUsuario, contrasena)
            .then((token) => {
                localStorage.setItem('token', token);
                const usuarioDecodificado = jwtDecode(token);
                setUsuario(usuarioDecodificado);

                const endpoint = usuarioDecodificado.rol === 'medico'
                    ? `${API_URL}/medicos?usuarioId=${usuarioDecodificado.id}`
                    : `${API_URL}/pacientes?usuarioId=${usuarioDecodificado.id}`;

                return axios.get(endpoint)
                    .then(res => {
                        localStorage.setItem('perfil', JSON.stringify(res.data));
                        setPerfil(res.data);
                        return usuarioDecodificado;
                    });
            });
    };

    const cerrarSesion = () => {
        localStorage.removeItem('perfil');
        localStorage.removeItem('token');
        setUsuario(null);
        setPerfil(null);
    };

    const estaAutenticado = !!usuario;
    const esMedico = usuario?.rol === 'medico';

    return (
        <ContextoAutenticacion.Provider
            value={{ usuario, perfil, iniciarSesion, cerrarSesion, estaAutenticado, esMedico }}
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