import axiosApi from '../config/axiosConfig';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

export function iniciarSesionServicio(nombreUsuario, contrasena) {
    return axiosApi.post(`${API_URL}/usuarios/login`, {
        nombreUsuario,
        contrasenia: contrasena
    })
    .then(res => res.data.token);
}