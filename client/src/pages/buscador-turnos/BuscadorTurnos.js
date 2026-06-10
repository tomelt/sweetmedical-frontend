import { useState, useEffect, useCallback } from 'react';
import { useAutenticacion } from '../../context/ContextoAutenticacion';
import { useCarrito } from '../../context/ContextoCarrito';
import turnosService from '../../services/turnoService.js';
import { MOCK_TURNOS, MOCK_MEDICOS, MOCK_PRACTICAS, MOCK_SEDES } from '../../mockdata/turnos.mock';
import { Search, X, SlidersHorizontal, ChevronLeft, ChevronRight, Check, ShoppingCart } from 'lucide-react';
import styles from './BuscadorTurnos.module.css';

export default function BuscadorTurnos() {
    //const { usuario } = useAutenticacion(); lo voy a necesitar despues para el tema de los planes
    const { agregar, quitar, estaEnCarrito } = useCarrito();

    const [medicos] = useState(MOCK_MEDICOS);
    const [practicas] = useState(MOCK_PRACTICAS);
    const [sedes] = useState(MOCK_SEDES);

    const [fechaSeleccionada, setFechaSeleccionada] = useState(new Date());
    const [filtros, setFiltros] = useState({
        medicoId: '',
        practicaId: '',
        sedeId: '',
    });
    const [sortBy, setSortBy] = useState('fecha');
    const [sortOrder, setSortOrder] = useState('asc');
    const [turnos, setTurnos] = useState([]);
    const [loading, setLoading] = useState(false);
    const [filtersOpen, setFiltersOpen] = useState(true);

    const filtrarYOrdenar = useCallback((todos) => {
        let filtered = [...todos];
        if (filtros.medicoId) filtered = filtered.filter(t => t.medico?.id === filtros.medicoId);
        if (filtros.practicaId) filtered = filtered.filter(t => t.practica?.id === filtros.practicaId);
        if (filtros.sedeId) filtered = filtered.filter(t => t.sede?.id === filtros.sedeId);
        filtered.sort((a, b) => {
            let cmp = sortBy === 'costo'
                ? (a.costo || 0) - (b.costo || 0)
                : new Date(a.fechaYHora) - new Date(b.fechaYHora);
            return sortOrder === 'desc' ? -cmp : cmp;
        });
        return filtered;
    }, [filtros, sortBy, sortOrder]);

    const buscar = useCallback(() => {
        setLoading(true);

        const fechaDesde = fechaSeleccionada.toISOString().split('T')[0];
        const fechaHasta = fechaDesde; // mismo día

        turnosService.getTurnosDisponibles({
            ...filtros,
            fechaDesde,
            fechaHasta,
        })
            .then(data => setTurnos(filtrarYOrdenar(data)))
            .catch(() => {
                // fallback al mock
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
        <div className={styles.page}>
            <h1 className={styles.title}>Buscar Turnos</h1>
            <p className={styles.subtitle}>Encontrá turnos disponibles según tu cobertura</p>

            <div className={styles.filtersSection}>
                <button
                    className={`btn btn-ghost ${styles.filtersToggle}`}
                    onClick={() => setFiltersOpen(!filtersOpen)}
                >
                    <SlidersHorizontal size={16} />
                    Filtros
                    {hayFiltrosActivos && (
                        <span className={styles.filterBadge}>
                            {Object.values(filtros).filter(Boolean).length}
                        </span>
                    )}
                </button>

                {filtersOpen && (
                    <form className={styles.filtersGrid} onSubmit={handleSearch}>
                        <div className="input-group">
                            <label>Profesional</label>
                            <select className="input-field" value={filtros.medicoId} onChange={e => handleFilterChange('medicoId', e.target.value)}>
                                <option value="">Todos los profesionales</option>
                                {medicos.map(m => <option key={m.id} value={m.id}>{m.nombre}</option>)}
                            </select>
                        </div>

                        <div className="input-group">
                            <label>Práctica</label>
                            <select className="input-field" value={filtros.practicaId} onChange={e => handleFilterChange('practicaId', e.target.value)}>
                                <option value="">Todas las prácticas</option>
                                {practicas.map(p => <option key={p.id} value={p.id}>{p.nombre}</option>)}
                            </select>
                        </div>

                        <div className="input-group">
                            <label>Sede</label>
                            <select className="input-field" value={filtros.sedeId} onChange={e => handleFilterChange('sedeId', e.target.value)}>
                                <option value="">Todas las sedes</option>
                                {sedes.map(s => <option key={s.id} value={s.id}>{s.nombre}</option>)}
                            </select>
                        </div>

                        <div className={styles.filterActions}>
                            <button type="submit" className="btn btn-primary">
                                <Search size={16} /> Buscar
                            </button>
                            {hayFiltrosActivos && (
                                <button type="button" className="btn btn-ghost" onClick={handleClearFilters}>
                                    <X size={16} /> Limpiar
                                </button>
                            )}
                        </div>
                    </form>
                )}
            </div>

            <div className={styles.dayNav}>
                <button className="btn btn-secondary btn-sm" onClick={irADiaAnterior}>
                    <ChevronLeft size={16} /> Anterior
                </button>
                <span className={styles.dayLabel}>{formatearFecha(fechaSeleccionada)}</span>
                <button className="btn btn-secondary btn-sm" onClick={irADiaSiguiente}>
                    Siguiente <ChevronRight size={16} />
                </button>
            </div>

            <div className={styles.sortBar}>
                <div className={styles.sortButtons}>
                    <span className={styles.sortLabel}>Ordenar por:</span>
                    <button className={`btn btn-sm ${sortBy === 'fecha' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => handleSort('fecha')}>
                        Fecha {sortBy === 'fecha' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </button>
                    <button className={`btn btn-sm ${sortBy === 'costo' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => handleSort('costo')}>
                        Costo {sortBy === 'costo' && (sortOrder === 'asc' ? '↑' : '↓')}
                    </button>
                </div>
            </div>

            {loading ? (
                <p className={styles.resultCount}>Cargando...</p>
            ) : turnos.length > 0 ? (
                <div className={styles.resultsGrid}>
                    {turnos.map((turno) => {
                        const enCarrito = estaEnCarrito(turno);
                        const cartId = `${turno.medico.id}-${turno.practica.id}-${turno.sede.id}-${turno.fechaYHora}`;
                        return (
                            <div key={cartId} className={styles.turnoCard}>
                                <p className={styles.turnoMedico}>{turno.medico.nombre}</p>
                                <p className={styles.turnoDetalle}>{turno.practica.nombre} — {turno.practica.duracionMins} min</p>
                                <p className={styles.turnoDetalle}>{turno.sede.nombre}</p>
                                <p className={styles.turnoDetalle}>
                                    {new Date(turno.fechaYHora).toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })} hs
                                </p>
                                <p className={styles.turnoCosto}>
                                    {turno.costo === 0 ? 'Sin cargo' : `$${turno.costo}`}
                                </p>
                                <button
                                    className={`btn btn-sm ${enCarrito ? 'btn-success' : 'btn-primary'}`}
                                    style={{ marginTop: 'var(--space-3)', width: '100%' }}
                                    onClick={() => enCarrito ? quitar(cartId) : agregar({ ...turno, _cartId: cartId })}
                                >
                                    {enCarrito ? <><Check size={14} /> Preseleccionado</> : <><ShoppingCart size={14} /> Preseleccionar</>}
                                </button>
                            </div>
                        );
                    })}
                </div>
            ) : (
                <div className={styles.emptyState}>
                    <Search size={40} strokeWidth={1.5} />
                    <p>No hay turnos disponibles para este día.<br />Probá con otro día o modificá los filtros.</p>
                </div>
            )}
        </div>
    );
}