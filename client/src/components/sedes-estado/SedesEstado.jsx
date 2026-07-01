import Spinner from '../spinner/Spinner';
import EstadoMensaje from '../estadoMensaje/EstadoMensaje';

const SedesEstado = ({ loading, error, sedes, botonVolver, children }) => {
    if (loading) return <Spinner />;

    if (error) return (
        <section className="estado-con-accion" aria-label="Error al cargar sedes">
            <EstadoMensaje tipo="error" mensaje="No pudimos cargar las sedes. Intentá más tarde." />
            {botonVolver}
        </section>
    );

    if (sedes.length === 0) return (
        <section className="estado-con-accion" aria-label="Sin sedes disponibles">
            <EstadoMensaje tipo="vacio" mensaje="No hay sedes disponibles por el momento." />
            {botonVolver}
        </section>
    );

    return children;
};

export default SedesEstado;