import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_URL;

const axiosApi = axios.create({ baseURL: API_BASE_URL });

axiosApi.interceptors.response.use(
  (response) => response,
  (error) => {
    const err = new Error(error.response?.data?.error ?? "Error desconocido");
    err.status = error.response?.status;
    err.detalles = error.response?.data?.detalles;
    return Promise.reject(err);
  }
);

export default axiosApi;