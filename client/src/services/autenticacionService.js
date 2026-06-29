import axios from 'axios';
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

export function iniciarSesionServicio(nombreUsuario, contrasena) {
    return axios.post(`${API_URL}/usuario/login`, { 
        nombreUsuario, 
        contrasenia: contrasena  // ← mapeás el nombre
    })
    .then(res => res.data.token);
}