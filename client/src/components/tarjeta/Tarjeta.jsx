import React from 'react';
import './Tarjeta.css';

const Tarjeta = ({ children, className = '' }) => {
  return (
    <section className={`tarjeta ${className}`}>
      {children}
    </section>
  );
};

export default Tarjeta;
