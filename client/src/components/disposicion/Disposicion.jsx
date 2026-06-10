import React from 'react';
import { Outlet } from 'react-router-dom';
import BarraLateral from '../barra-lateral/BarraLateral';
import './Disposicion.css';

const Disposicion = () => {
  return (
    <section className="disposicion">
      <BarraLateral />
      <main className="disposicion-contenido">
        <Outlet />
      </main>
    </section>
  );
};

export default Disposicion;
