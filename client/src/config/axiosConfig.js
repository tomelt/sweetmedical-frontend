import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL;

const axiosApi = axios.create({ baseURL: API_BASE_URL });

axiosApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const sinConexion = !error.response;

    const err = new Error(
      sinConexion
        ? "No pudimos conectarnos al servidor. Intentá más tarde."
        : error.response.data?.error ?? "Error desconocido"
    );
    err.status = error.response?.status;          
    err.detalles = error.response?.data?.detalles;
    err.tipo = sinConexion ? "conexion" : "cliente"; 
    return Promise.reject(err);
  }
);

export const clasificarError = (err) => {
  if (err.tipo === "conexion") return "servidor";   
  if (err.status >= 400 && err.status < 500) return "cliente"; 
  return "servidor";                                
};

export default axiosApi;