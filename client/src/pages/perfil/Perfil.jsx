import React from 'react';
import { User, Shield, CreditCard, Award } from 'lucide-react';
import { useAutenticacion } from '../../context/ContextoAutenticacion';
import Tarjeta from '../../components/tarjeta/Tarjeta';
import { obtenerIniciales } from '../../utils';
import './Perfil.css';

const Perfil = () => {
    const { perfil, esMedico } = useAutenticacion();

    const nombreCompleto = esMedico
        ? perfil?.nombre
        : `${perfil?.nombre} ${perfil?.apellido}`;

    const datosPaciente = [
        { icono: User, etiqueta: 'Nombre', valor: perfil?.nombre },
        { icono: User, etiqueta: 'Apellido', valor: perfil?.apellido },
        { icono: Shield, etiqueta: 'Obra Social', valor: perfil?.obraSocial?.nombre },
        { icono: CreditCard, etiqueta: 'Plan', valor: perfil?.plan?.nombre },
    ];

    const datosMedico = [
        { icono: Award, etiqueta: 'Matrícula', valor: perfil?.matricula },
        { icono: User, etiqueta: 'Nombre', valor: perfil?.nombre },
    ];

    const datos = esMedico ? datosMedico : datosPaciente;

    return (
        <main className="perfil-pagina">
            <header className="perfil-encabezado">
                <h1 className="perfil-titulo">Mi Perfil</h1>
                <p className="perfil-subtitulo">Tu información personal</p>
            </header>
            <Tarjeta className="perfil-tarjeta-principal" aria-label={`Perfil de ${nombreCompleto}`}>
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
