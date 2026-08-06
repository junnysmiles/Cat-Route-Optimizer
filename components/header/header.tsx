// components/Header.tsx
import React from 'react';
import { Box, Typography } from '@mui/material';
import PetsIcon from '@mui/icons-material/Pets';

export default function Header() {
  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'auto 1fr',
        alignItems: 'center',
        gap: 2,
        mb: 4,
      }}
    >
      <PetsIcon color="secondary" sx={{ fontSize: 48, display: 'block' }} />
      <Box>
        <Typography 
          variant="h4"
          component="h1"
          sx={{
            fontWeight: 'bold',
            color: '#2c3e50',
            m: 0,
            p: 0,
            lineHeight: 1.2,
          }}
        >
          Pet-Sitter Cat Route Optimizer
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, p: 0 }}>
          Graph Pathfinding & Priority Queue Visualization
        </Typography>
      </Box>
    </Box>
  );
}