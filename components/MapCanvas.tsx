import React from 'react';
import { Paper, Typography, Box } from '@mui/material';

interface MapCanvasProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

export default function MapCanvas({ canvasRef }: MapCanvasProps) {
  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3, border: '1px solid #edf2f7', textAlign: 'center' }}>
      <Typography 
        variant="h6" 
        gutterBottom 
        sx={{ textAlign: "left", color: "#2c3e50", fontWeight: "bold" }}
      >
        Neighborhood Graph Map
      </Typography>
      <Box sx={{display: "flex", justifyContent: "center",  mt: 2}}>
        <canvas
          ref={canvasRef}
          width={650}
          height={460}
          style={{
            backgroundColor: '#ffffff',
            border: '2px solid #e2e8f0',
            borderRadius: '8px',
            width: '100%',
            maxWidth: '650px',
            height: 'auto',
          }}
        />
      </Box>
    </Paper>
  );
}