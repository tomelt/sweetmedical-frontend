export const mensajeDeError = (err, fallbackMsg) =>
    err.tipo === 'conexion' || err.status >= 500
        ? fallbackMsg
        : err.message;