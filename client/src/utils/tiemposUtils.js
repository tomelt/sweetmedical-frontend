export const formatHora = (hora) => {
        if (!hora) return '';
        const [h, m] = hora.split(':');
        return `${h.padStart(2, '0')}:${m.padStart(2, '0')}`;
    };