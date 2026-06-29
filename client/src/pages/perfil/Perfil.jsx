import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { User, Shield, CreditCard, Award } from 'lucide-react';
import { useAutenticacion } from '../../context/ContextoAutenticacion';
import Tarjeta from '../../components/tarjeta/Tarjeta';
import { obtenerIniciales } from '../../utils';
import './Perfil.css';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

const Perfil = () => {
    const { usuario, esMedico } = useAutenticacion();
    const [datos, setDatos] = useState([]);
    const [nombreCompleto, setNombreCompleto] = useState('');

    useEffect(() => {
        if (!usuario) return;

        const endpoint = esMedico
            ? `${API_URL}/medicos/${usuario.id}`
            : `${API_URL}/pacientes?usuarioId=${usuario.id}`;

        axios.get(endpoint)
            .then(res => {
                const data = res.data;
                setNombreCompleto(esMedico ? data.nombre : `${data.nombre} ${data.apellido}`);

                if (esMedico) {
                    setDatos([
                        { icono: Award, etiqueta: 'Matrícula', valor: data.matricula },
                        { icono: User, etiqueta: 'Nombre', valor: data.nombre },
                    ]);
                } else {
                    setDatos([
                        { icono: User, etiqueta: 'Nombre', valor: data.nombre },
                        { icono: User, etiqueta: 'Apellido', valor: data.apellido },
                        { icono: Shield, etiqueta: 'Obra Social', valor: data.obraSocial },
                        { icono: CreditCard, etiqueta: 'Plan', valor: data.plan },
                    ]);
                }
            })
            .catch(err => console.error('Error al obtener perfil', err));
    }, [usuario]);

    return (
        <main className="perfil-pagina">
            <header className="perfil-encabezado">
                <h1 className="perfil-titulo">Mi Perfil</h1>
                <p className="perfil-subtitulo">Tu información personal</p>
            </header>
            <Tarjeta className="perfil-tarjeta-principal">
                <figure className="perfil-avatar" aria-hidden="true">
                    {obtenerIniciales(nombreCompleto)}
                </figure>
                <header className="perfil-info-principal">
                    <h2 className="perfil-nombre">{nombreCompleto}</h2>
                    <p className="perfil-rol">
                        {esMedico ? 'Profesional Médico' : 'Paciente'}
                    </p>
                </header>
            </Tarjeta>
            <Tarjeta>
                <h3 className="perfil-datos-titulo">Información personal</h3>
                <ul className="perfil-lista" aria-label="Datos del perfil">
                    {datos.map((dato) => {
                        const Icono = dato.icono;
                        return (
                            <li key={dato.etiqueta} className="perfil-dato">
                                <Icono size={18} className="perfil-dato-icono" aria-hidden="true" />
                                <span className="perfil-dato-etiqueta">{dato.etiqueta}</span>
                                <span className="perfil-dato-valor">{dato.valor || '—'}</span>
                            </li>
                        );
                    })}
                </ul>
            </Tarjeta>
        </main>
    );
};

export default Perfil;
