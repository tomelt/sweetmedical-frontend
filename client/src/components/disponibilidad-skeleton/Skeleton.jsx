import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import './Skeleton.css';

export default function SkeletonPersonalizado() {
  return (
    <Box className="skeleton-container"
      aria-label="Cargando contenido"
      aria-busy="true"
      role="status"
    >
      <Skeleton
        variant="rounded"
        animation="wave"
        className="skeleton"
        aria-hidden="true" 
      />

      <Skeleton
        variant="rounded"
        animation="wave"
        className="skeleton"
        aria-hidden="true" 
      />

      <Skeleton
        variant="rounded"
        animation="wave"
        className="skeleton"
        aria-hidden="true" 
      />
    </Box>
  );
}

