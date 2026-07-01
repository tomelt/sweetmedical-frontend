import { useState, useEffect, useCallback } from 'react';
import { useCarrito } from '../../context/ContextoCarrito';
import { useAutenticacion } from '../../context/ContextoAutenticacion';
import turnosService from '../../services/turnoService.js';
import { MOCK_TURNOS } from '../../mockdata/turnos.mock';
import { Search, X, SlidersHorizontal, ChevronLeft, ChevronRight, Check, ShoppingCart } from 'lucide-react';
import styles from './BuscadorTurnos.module.css';
import api from '../../utils/api.js';

export default function BuscadorTurnos() {
    const { agregar, quitar, estaEnCarrito } = useCarrito();
    const { usuario } = useAutenticacion();

    console.log(usuario);

    const [medicos, setMedicos] = useState([]);
    const [practicas, setPracticas] = useState([]);
    const [sedes, setSedes] = useState([]);

    useEffect(() => {
        api.get('/medicos').then(res => setMedicos(res.data.map(m => ({ id: m._id, nombre: m.nombre }))));
        api.get('/servicios/practicas').then(res => setPracticas(res.data));
        api.get('/sedes').then(res => setSedes(res.data.map(s => ({ id: s.id, nombre: s.nombre }))));
    }, []);

    const [fechaSeleccionada, setFechaSeleccionada] = useState(new Date());
    const [filtros, setFiltros] = useState({ medicoId: '', practicaId: '', sedeId: '' });
    const [sortBy, setSortBy] = useState('fecha');
    const [sortOrder, setSortOrder] = useState('asc');
    const [turnos, setTurnos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [filtersOpen, setFiltersOpen] = useState(true);

    const filtrarYOrdenar = useCallback((todos) => {
        let filtered = [...todos];
        if (filtros.medicoId) filtered = filtered.filter(t => t.medico?.id === filtros.medicoId);
        if (filtros.practicaId) filtered = filtered.filter(t => t.practica?.nombre === filtros.practicaId);
        if (filtros.sedeId) filtered = filtered.filter(t => t.sede?.id === filtros.sedeId);
        filtered.sort((a, b) => {
            let cmp = sortBy === 'costo'
                ? (a.costoConPlan || 0) - (b.costoConPlan || 0)
                : new Date(a.fechaYHora) - new Date(b.fechaYHora);
            return sortOrder === 'desc' ? -cmp : cmp;
        });
        return filtered;
    }, [filtros, sortBy, sortOrder]);

    

    const buscar = useCallback(() => {
        setLoading(true);
        const fechaDesde = [
                fechaSeleccionada.getFullYear(),
                String(fechaSeleccionada.getMonth() + 1).padStart(2, '0'),
                String(fechaSeleccionada.getDate()).padStart(2, '0')
                ].join('-');
        const fechaHasta = fechaDesde;

        turnosService.getTurnosDisponibles({ userId: usuario?.id, ...filtros, fechaDesde, fechaHasta })
            .then(data => setTurnos(filtrarYOrdenar(data)))
            .catch(() => {
                const base = MOCK_TURNOS.filter(t => {
                    const f = new Date(t.fechaYHora);
                    return (
                        f.getFullYear() === fechaSeleccionada.getFullYear() &&
                        f.getMonth() === fechaSeleccionada.getMonth() &&
                        f.getDate() === fechaSeleccionada.getDate()
                    );
                });
                setTurnos(filtrarYOrdenar(base));
            })
            .finally(() => setLoading(false));
    }, [fechaSeleccionada, filtrarYOrdenar, filtros]);

    useEffect(() => { buscar(); }, [fechaSeleccionada, sortBy, sortOrder]); // eslint-disable-line

    const handleFilterChange = (field, value) => setFiltros(prev => ({ ...prev, [field]: value }));
    const handleSearch = (e) => { e.preventDefault(); buscar(); };
    const handleClearFilters = () => setFiltros({ medicoId: '', practicaId: '', sedeId: '' });
    const handleSort = (newSortBy) => {
        if (sortBy === newSortBy) setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc');
        else { setSortBy(newSortBy); setSortOrder('asc'); }
    };

    const irADiaAnterior = () => {
        const d = new Date(fechaSeleccionada);
        d.setDate(d.getDate() - 1);
        setFechaSeleccionada(d);
    };

    const irADiaSiguiente = () => {
        const d = new Date(fechaSeleccionada);
        d.setDate(d.getDate() + 1);
        setFechaSeleccionada(d);
    };

    const formatearFecha = (fecha) => fecha.toLocaleDateString('es-AR', {
        weekday: 'long', day: 'numeric', month: 'long'
    });

    const hayFiltrosActivos = Object.values(filtros).some(v => v !== '');

    return (
        <main className={styles.page}>
            <h1 className={styles.title}>Buscar Turnos</h1>
            <p className={styles.subtitle}>Encontrá turnos disponibles según tu cobertura</p>

            <div className={styles.filtersSection}>
                <button
                    className={styles.filtrosToggle}
                    onClick={() => setFiltersOpen(!filtersOpen)}
                    aria-expanded={filtersOpen}
                    aria-controls="filtros-form"
                >
                    <SlidersHorizontal size={16} aria-hidden="true" />
                    Filtros
                    {hayFiltrosActivos && (
                        <span
                            className={styles.filterBadge}
                            aria-label={`${Object.values(filtros).filter(Boolean).length} filtros activos`}
                        >
                            {Object.values(filtros).filter(Boolean).length}
                        </span>
                    )}
                </button>

                {filtersOpen && (
                    <form id="filtros-form" className={styles.filtersGrid} onSubmit={handleSearch}>
                        <div className={styles.inputGroup}>
                            <label htmlFor="filtro-medico">Profesional</label>
                            <select
                                id="filtro-medico"
                                className={styles.inputField}
                                value={filtros.medicoId}
                                onChange={e => handleFilterChange('medicoId', e.target.value)}
                            >
                                <option value="">Todos los profesionales</option>
                                {medicos.map(m => <option key={m.id} value={m.id}>{m.nombre}</option>)}
                            </select>
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="filtro-practica">Práctica</label>
                            <select
                                id="filtro-practica"
                                className={styles.inputField}
                                value={filtros.practicaId}
                                onChange={e => handleFilterChange('practicaId', e.target.value)}
                            >
                                <option value="">Todas las prácticas</option>
                                {practicas.map(p => <option key={p.id} value={p.nombre}>{p.nombre}</option>)}
                            </select>
                        </div>

                        <div className={styles.inputGroup}>
                            <label htmlFor="filtro-sede">Sede</label>
                            <select
                                id="filtro-sede"
                                className={styles.inputField}
                                value={filtros.sedeId}
                                onChange={e => handleFilterChange('sedeId', e.target.value)}
                            >
                                <option value="">Todas las sedes</option>
                                {sedes.map(s => <option key={s.id} value={s.id}>{s.nombre}</option>)}
                            </select>
                        </div>

                        <div className={styles.filterActions}>
                            <button type="submit" className={styles.btnPrimary}>
                                <Search size={16} aria-hidden="true" /> Buscar
                            </button>
                            {hayFiltrosActivos && (
                                <button type="button" className={styles.btnGhost} onClick={handleClearFilters}>
                                    <X size={16} aria-hidden="true" /> Limpiar
                                </button>
                            )}
                        </div>
                    </form>
                )}
            </div>

            <div className={styles.dayNav}>
                <button className={styles.btnSecondary} onClick={irADiaAnterior} aria-label="Ir al día anterior">
                    <ChevronLeft size={16} aria-hidden="true" aria-hidden="true" /> Anterior
                </button>
                <span className={styles.dayLabel} aria-live="polite">
                    {formatearFecha(fechaSeleccionada)}
                </span>
                <button className={styles.btnSecondary} onClick={irADiaSiguiente} aria-label="Ir al día siguiente">
                    Siguiente <ChevronRight size={16} aria-hidden="true" />
                </button>
            </div>

            <div className={styles.sortBar}>
                <div className={styles.sortButtons}>
                    <span className={styles.sortLabel}>Ordenar por:</span>
                    <button
                        className={sortBy === 'fecha' ? styles.btnSortActivo : styles.btnSort}
                        onClick={() => handleSort('fecha')}
                        aria-pressed={sortBy === 'fecha'}
                    >
                        Fecha {sortBy === 'fecha' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </button>
                    <button
                        className={sortBy === 'costo' ? styles.btnSortActivo : styles.btnSort}
                        onClick={() => handleSort('costo')}
                        aria-pressed={sortBy === 'costo'}
                    >
                        Costo {sortBy === 'costo' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </button>
                </div>
            </div>

            {loading ? (
                <div className={styles.loadingGrid} aria-busy="true" aria-label="Cargando turnos">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className={styles.skeletonCard} aria-hidden="true">
                            <div className={styles.skeletonLine} style={{ width: '60%' }} />
                            <div className={styles.skeletonLine} style={{ width: '80%' }} />
                            <div className={styles.skeletonLine} style={{ width: '50%' }} />
                            <div className={styles.skeletonLine} style={{ width: '40%' }} />
                            <div className={styles.skeletonBtn} />
                        </div>
                    ))}
                </div>
            ) : turnos.length > 0 ? (
                <div className={styles.resultsGrid}>
                    {turnos.map((turno) => {
                        const enCarrito = estaEnCarrito(turno);
                        const cartId = `${turno.medico.id}-${turno.practica.id}-${turno.sede.id}-${turno.fechaYHora}`;
                        return (
                            <article key={cartId} className={styles.turnoCard} aria-label={`Turno con ${turno.medico.nombre}, ${turno.practica.nombre}`}>
                                <p className={styles.turnoMedico}>{turno.medico.nombre}</p>
                                <p className={styles.turnoDetalle}>{turno.practica.nombre} — {turno.practica.duracionMins} min</p>
                                <p className={styles.turnoDetalle}>{turno.sede.nombre}</p>
                                <p className={styles.turnoDetalle}>
                                    <time dateTime={turno.fechaYHora}>
                                        {new Date(turno.fechaYHora).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })} hs
                                    </time>
                                </p>
                                <p className={styles.turnoCosto}>
                                    {turno.costoSinPlan !== turno.costoConPlan && (
                                        <span className={styles.costoTachado}>${turno.costoSinPlan}</span>
                                    )}
                                    {turno.costoConPlan === 0 ? 'Sin cargo' : `$${turno.costoConPlan}`}
                                </p>
                                <button
                                    className={enCarrito ? styles.btnSuccess : styles.btnPrimary}
                                    style={{ marginTop: '0.75rem', width: '100%' }}
                                    onClick={() => enCarrito ? quitar(cartId) : agregar({ ...turno, _cartId: cartId })}
                                    aria-label={enCarrito
                                        ? `Quitar turno con ${turno.medico.nombre} de la preselección`
                                        : `Preseleccionar turno con ${turno.medico.nombre}`
                                    }
                                >
                                    {enCarrito
                                        ? <><Check size={14} aria-hidden="true" /> Preseleccionado</>
                                        : <><ShoppingCart size={14} aria-hidden="true" /> Preseleccionar</>
                                    }
                                </button>
                            </article>
                        );
                    })}
                </div>
            ) : (
                <div className={styles.emptyState} role="status" aria-label="Sin resultados">
                    <Search size={40} strokeWidth={1.5} aria-hidden="true" />
                    <p>No hay turnos disponibles para este día.<br />Probá con otro día o modificá los filtros.</p>
                </div>
            )}
        </main>
    );
}