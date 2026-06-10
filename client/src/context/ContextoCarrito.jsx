import { createContext, useContext, useState } from 'react';

const ContextoCarrito = createContext();

export function ProveedorCarrito({ children }) {
    const [items, setItems] = useState([]);

    const agregar = (turno) => {
        setItems(prev => {
            const id = turno.medico.id + turno.fechaYHora;
            if (prev.find(t => t.medico.id + t.fechaYHora === id)) return prev;
            return [...prev, { ...turno, _cartId: id }];
        });
    };

    const quitar = (cartId) => {
        setItems(prev => prev.filter(t => t._cartId !== cartId));
    };

    const estaEnCarrito = (turno) => {
        const id = `${turno.medico.id}-${turno.practica.id}-${turno.sede.id}-${turno.fechaYHora}`;
        return items.some(t => t._cartId === id);
    };

    const vaciar = () => setItems([]);

    const total = items.reduce((acc, t) => acc + (t.costo || 0), 0);

    return (
        <ContextoCarrito.Provider value={{ items, agregar, quitar, estaEnCarrito, vaciar, total }}>
            {children}
        </ContextoCarrito.Provider>
    );
}

export function useCarrito() {
    const ctx = useContext(ContextoCarrito);
    if (!ctx) throw new Error('useCarrito debe usarse dentro de ProveedorCarrito');
    return ctx;
}