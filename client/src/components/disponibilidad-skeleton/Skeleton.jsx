import Box from '@mui/material/Box';
import Skeleton from '@mui/material/Skeleton';
import './Skeleton.css';

export default function SkeletonPersonalizado() {
  return (
    <Box className="skeleton-container">
      <Skeleton
        variant="rounded"
        animation="wave"
        className="skeleton"
      />

      <Skeleton
        variant="rounded"
        animation="wave"
        className="skeleton"
      />

      <Skeleton
        variant="rounded"
        animation="wave"
        className="skeleton"
      />
    </Box>
  );
}

