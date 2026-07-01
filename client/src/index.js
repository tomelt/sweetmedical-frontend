import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ProveedorAutenticacion } from './context/ContextoAutenticacion';
import { ProveedorCarrito } from './context/ContextoCarrito';
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
    <ProveedorAutenticacion>
        <ProveedorCarrito>
            <App />
        </ProveedorCarrito>
    </ProveedorAutenticacion>
  </BrowserRouter>
);
