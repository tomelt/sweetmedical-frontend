import React from 'react';
import './EstadoVacio.css';

const EstadoVacio = ({ icono: Icono, titulo, descripcion }) => {
  return (
    <section className="estado-vacio"  aria-label={titulo}>
      {Icono && <Icono size={48} aria-hidden="true" />}
      <h3 className="estado-vacio-titulo">{titulo}</h3>
      <p className="estado-vacio-descripcion">{descripcion}</p>
    </section>
  );
};

export default EstadoVacio;
