// components/spinner/Spinner.jsx
import CircularProgress from '@mui/material/CircularProgress';

const Spinner = ({ size = 32, color = '#1a1a2e' }) => (
    <div className='loading-container'>
        <CircularProgress size={size} sx={{ color }} />
    </div>
);

export default Spinner;