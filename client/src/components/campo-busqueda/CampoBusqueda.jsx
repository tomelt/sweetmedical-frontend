import React from 'react';
import { Search } from 'lucide-react';
import './CampoBusqueda.css';

const CampoBusqueda = ({ id, etiqueta, placeholder, valor, alCambiar }) => {
  return (
    <fieldset className="campo-busqueda">
      <label htmlFor={id} className="campo-busqueda-etiqueta">
        {etiqueta}
      </label>
      <section className="campo-busqueda-contenedor">
        <Search size={16} className="campo-busqueda-icono" aria-hidden="true" />
        <input
          id={id}
          type="text"
          className="campo-busqueda-entrada"
          placeholder={placeholder}
          value={valor}
          onChange={(e) => alCambiar(e.target.value)}
        />
      </section>
    </fieldset>
  );
};

export default CampoBusqueda;
