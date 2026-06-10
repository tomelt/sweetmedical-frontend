import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCarrito } from '../../context/ContextoCarrito';
import turnosService from '../../services/turnoService';
import { ShoppingCart, Trash2, Calendar, Clock, MapPin, User, Search, CheckCircle } from 'lucide-react';
import styles from './Carrito.module.css';

export default function Carrito() {
    const { items, quitar, vaciar, total } = useCarrito();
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
                    medico: turno.medico?.id,
                    paciente: turno.pacienteId,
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
            <div className={styles.page}>
                <h1 className={styles.title}>Reserva Completada</h1>
                <div className={styles.successCard}>
                    <CheckCircle size={48} className={styles.successIcon} />
                    <h2>¡Tus turnos fueron procesados!</h2>
                    <p>{exitosos} turno{exitosos !== 1 ? 's' : ''} reservado{exitosos !== 1 ? 's' : ''} exitosamente.</p>
                    {fallidos > 0 && (
                        <p className={styles.errorText}>
                            {fallidos} turno{fallidos !== 1 ? 's' : ''} no pudieron reservarse. Intentá nuevamente.
                        </p>
                    )}
                    <div className={styles.successActions}>
                        <Link to="/mis-turnos" className="btn btn-primary">Ver Mis Turnos</Link>
                        <Link to="/turnos" className="btn btn-secondary">Buscar Más Turnos</Link>
                    </div>
                </div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className={styles.page}>
                <h1 className={styles.title}>Preselección de Turnos</h1>
                <div className={styles.emptyState}>
                    <ShoppingCart size={48} strokeWidth={1.5} />
                    <p className={styles.emptyTitle}>No tenés turnos preseleccionados</p>
                    <p className={styles.emptySubtitle}>
                        Buscá turnos disponibles y agregalos a tu preselección para reservarlos.
                    </p>
                    <Link to="/turnos" className="btn btn-primary">
                        <Search size={16} /> Buscar Turnos
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <div className={styles.pageHeader}>
                <div>
                    <h1 className={styles.title}>Preselección de Turnos</h1>
                    <p className={styles.subtitle}>
                        {items.length} turno{items.length !== 1 ? 's' : ''} preseleccionado{items.length !== 1 ? 's' : ''}
                    </p>
                </div>
                <button className="btn btn-ghost btn-sm" onClick={vaciar}>
                    <Trash2 size={14} /> Vaciar
                </button>
            </div>

            <div className={styles.layout}>
                <div className={styles.itemsList}>
                    {items.map((turno) => (
                        <div key={turno._cartId} className={styles.itemCard}>
                            <div className={styles.itemHeader}>
                                <div className={styles.medicoInfo}>
                                    <div className={styles.avatar}><User size={16} /></div>
                                    <div>
                                        <p className={styles.medicoName}>{turno.medico?.nombre}</p>
                                        <p className={styles.servicio}>{turno.practica?.nombre}</p>
                                    </div>
                                </div>
                                <button
                                    className={styles.removeBtn}
                                    onClick={() => quitar(turno._cartId)}
                                    aria-label="Eliminar de preselección"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                            <div className={styles.itemDetails}>
                                <span><Calendar size={14} /> {formatDate(turno.fechaYHora)}</span>
                                <span><Clock size={14} /> {formatTime(turno.fechaYHora)}</span>
                                <span><MapPin size={14} /> {turno.sede?.nombre}</span>
                            </div>
                            <div className={styles.itemCosto}>
                                {formatCurrency(turno.costo)}
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.summary}>
                    <div className={styles.summaryCard}>
                        <h3 className={styles.summaryTitle}>Resumen</h3>
                        <div className={styles.summaryRow}>
                            <span>Turnos preseleccionados</span>
                            <span>{items.length}</span>
                        </div>
                        <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                            <span>Total estimado</span>
                            <span className={styles.totalValue}>{formatCurrency(total)}</span>
                        </div>
                        <button
                            className="btn btn-primary btn-lg"
                            onClick={() => setConfirmando(true)}
                        >
                            Reservar Todos
                        </button>
                        <Link to="/turnos" className="btn btn-secondary">
                            Seguir Buscando
                        </Link>
                    </div>
                </div>
            </div>

            {confirmando && (
                <div className={styles.modalOverlay}>
                    <div className={styles.modal}>
                        <h3 className={styles.modalTitle}>Confirmar Reserva</h3>
                        <p className={styles.modalText}>
                            ¿Estás seguro de reservar {items.length} turno{items.length !== 1 ? 's' : ''} por un total estimado de {formatCurrency(total)}?
                        </p>
                        <div className={styles.modalActions}>
                            <button className="btn btn-ghost" onClick={() => setConfirmando(false)} disabled={reservando}>
                                Cancelar
                            </button>
                            <button className="btn btn-primary" onClick={handleReservarTodos} disabled={reservando}>
                                {reservando ? 'Reservando...' : 'Confirmar'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}