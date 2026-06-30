import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCarrito } from '../../context/ContextoCarrito';
import turnosService from '../../services/turnoService';
import { ShoppingCart, Trash2, Calendar, Clock, MapPin, User, Search, CheckCircle } from 'lucide-react';
import styles from './Carrito.module.css';
import { useAutenticacion } from '../../context/ContextoAutenticacion';

export default function Carrito() {
    const { items, quitar, vaciar, total } = useCarrito();
    const { usuario, perfil } = useAutenticacion();
    const [confirmando, setConfirmando] = useState(false);
    const [reservando, setReservando] = useState(false);
    const [reservados, setReservados] = useState([]);

    const formatDate = (dateStr) => {
        if (!dateStr) return '';
        return new Date(dateStr).toLocaleDateString('es-AR', {
            weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
        });
    };

    const formatTime = (dateStr) => {
        if (!dateStr) return '';
        return new Date(dateStr).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
    };

    const formatCurrency = (amount) => {
        if (amount == null) return '-';
        return new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', minimumFractionDigits: 0 }).format(amount);
    };

    const handleReservarTodos = async () => {
        setReservando(true);
        const results = [];
        for (const turno of items) {
            try {
                await turnosService.reservar({
                    userId: usuario?.id,
                    medico: turno.medico?.id,
                    practica: turno.practica?.id,
                    sede: turno.sede?.id,
                    fechaHora: turno.fechaYHora,
                });
                results.push({ ...turno, success: true });
            } catch {
                results.push({ ...turno, success: false });
            }
        }
        setReservados(results);
        vaciar();
        setConfirmando(false);
        setReservando(false);
    };

    if (reservados.length > 0) {
        const exitosos = reservados.filter(r => r.success).length;
        const fallidos = reservados.filter(r => !r.success).length;
        return (
            <main className={styles.page}>
                <h1 className={styles.title}>Reserva completada</h1>
                <div className={styles.successCard} role="status">
                    <CheckCircle size={48} className={styles.successIcon} aria-hidden="true" />
                    <h2>¡Tus turnos fueron procesados!</h2>
                    <p>{exitosos} turno{exitosos !== 1 ? 's' : ''} reservado{exitosos !== 1 ? 's' : ''} exitosamente.</p>
                    {fallidos > 0 && (
                        <p className={styles.errorText} role="alert">
                            {fallidos} turno{fallidos !== 1 ? 's' : ''} no pudieron reservarse. Intentá nuevamente.
                        </p>
                    )}
                    <div className={styles.successActions}>
                        <Link to="/mis-turnos" className={styles.btnPrimary}>Ver mis turnos</Link>
                        <Link to="/turnos" className={styles.btnSecondary}>Buscar más turnos</Link>
                    </div>
                </div>
            </main>
        );
    }

    if (items.length === 0) {
        return (
            <main className={styles.page}>
                <h1 className={styles.title}>Preselección de turnos</h1>
                <div className={styles.emptyState} role="status">
                    <ShoppingCart size={48} strokeWidth={1.5} aria-hidden="true" />
                    <p className={styles.emptyTitle}>No tenés turnos preseleccionados</p>
                    <p className={styles.emptySubtitle}>
                        Buscá turnos disponibles y agregalos a tu preselección para reservarlos.
                    </p>
                    <Link to="/turnos" className={styles.btnPrimary}>
                        <Search size={16} aria-hidden="true" /> Buscar turnos
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className={styles.page}>
            <div className={styles.pageHeader}>
                <div>
                    <h1 className={styles.title}>Preselección de turnos</h1>
                    <p className={styles.subtitle}>
                        {items.length} turno{items.length !== 1 ? 's' : ''} preseleccionado{items.length !== 1 ? 's' : ''}
                    </p>
                </div>
                <button className={styles.btnGhostSm} onClick={vaciar} aria-label="Vaciar preselección">
                    <Trash2 size={14} aria-hidden="true" /> Vaciar
                </button>
            </div>

            <div className={styles.layout}>
                <div className={styles.itemsList} aria-label="Turnos preseleccionados">
                    {items.map((turno) => (
                        <article key={turno._cartId} className={styles.itemCard} aria-label={`Turno con ${turno.medico?.nombre}, ${turno.practica?.nombre}`}>
                            <div className={styles.itemHeader}>
                                <div className={styles.medicoInfo}>
                                    <div className={styles.avatar} aria-hidden="true"><User size={16} /></div>
                                    <div>
                                        <p className={styles.medicoName}>{turno.medico?.nombre}</p>
                                        <p className={styles.servicio}>{turno.practica?.nombre}</p>
                                    </div>
                                </div>
                                <button
                                    className={styles.removeBtn}
                                    onClick={() => quitar(turno._cartId)}
                                    aria-label={`Eliminar turno con ${turno.medico?.nombre} de la preselección`}
                                >
                                    <Trash2 size={16} aria-hidden="true" />
                                </button>
                            </div>
                            <div className={styles.itemDetails}>
                                <span><Calendar size={14} aria-hidden="true" /> <time dateTime={turno.fechaYHora}>{formatDate(turno.fechaYHora)}</time></span>
                                <span><Clock size={14} aria-hidden="true" /> <time dateTime={turno.fechaYHora}>{formatTime(turno.fechaYHora)}</time></span>
                                <span><MapPin size={14} aria-hidden="true" /> {turno.sede?.nombre}</span>
                            </div>
                            <div className={styles.itemCosto}>
                                {turno.costoConPlan === 0 ? 'Sin cargo' : formatCurrency(turno.costoConPlan)}
                            </div>
                        </article>
                    ))}
                </div>

                <div className={styles.summary}>
                    <div className={styles.summaryCard}>
                        <h2 className={styles.summaryTitle}>Resumen</h2>
                        <div className={styles.summaryRow}>
                            <span>Turnos preseleccionados</span>
                            <span>{items.length}</span>
                        </div>
                        <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                            <span>Total estimado</span>
                            <span className={styles.totalValue}>{formatCurrency(total)}</span>
                        </div>
                        <button
                            className={styles.btnPrimaryLg}
                            onClick={() => setConfirmando(true)}
                        >
                            Reservar todos
                        </button>
                        <Link to="/turnos" className={styles.btnSecondary}>
                            Seguir buscando
                        </Link>
                    </div>
                </div>
            </div>

            {confirmando && (
                <div className={styles.modalOverlay}  >
                    <div className={styles.modal} role="alertdialog" aria-labelledby="modal-titulo" aria-describedby="modal-texto"  aria-modal="true"  tabIndex={-1}>
                        <h2 id="modal-titulo" className={styles.modalTitle}>Confirmar reserva</h2>
                        <p id="modal-texto" className={styles.modalText}>
                            ¿Estás seguro de reservar {items.length} turno{items.length !== 1 ? 's' : ''} por un total estimado de {formatCurrency(total)}?
                        </p>
                        <div className={styles.modalActions}>
                            <button className={styles.btnGhost} onClick={() => setConfirmando(false)} disabled={reservando}>
                                Cancelar
                            </button>
                            <button className={styles.btnPrimary} onClick={handleReservarTodos} disabled={reservando} aria-busy={reservando}>
                                {reservando ? 'Reservando...' : 'Confirmar'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}