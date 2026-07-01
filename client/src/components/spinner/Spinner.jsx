import CircularProgress from '@mui/material/CircularProgress';

const Spinner = ({ size = 32, color = '#1a1a2e' }) => (
    <div className='loading-container' role="status" aria-label="Cargando">
        <CircularProgress size={size} sx={{ color }} aria-hidden="true"  />
    </div>
);

export default Spinner;