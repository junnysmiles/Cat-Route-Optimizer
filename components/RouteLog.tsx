import React from 'react';
import { Paper, Typography, Box } from '@mui/material';
import TerminalIcon from '@mui/icons-material/Terminal';
import type { LogEntry } from '@/types/cat-route';

interface RouteLogProps {
  logs: LogEntry[];
}

export default function RouteLog({ logs }: RouteLogProps) {
  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        border: '1px solid #2d3748',
        backgroundColor: '#2d3748',
        color: '#a0aec0',
      }}
    >
      <Typography 
        variant="h6" 
        gutterBottom 
        sx={{display: "flex", alignItems: "center", gap: 1, color: "white"}}
        >
        <TerminalIcon /> Route Log Output
      </Typography>
      <Box sx={{ fontFamily: 'monospace', minHeight: '120px', maxHeight: '180px', overflowY: 'auto', pt: 1 }}>
        {logs.length === 0 ? (
          <Typography variant="body2" color="#718096">
            Click &quot;Run Route Optimizer&quot; to begin shortest path computation...
          </Typography>
        ) : (
          logs.map((log, idx) => (
            <Box key={idx} sx={{mb:1}}>
              <Typography
                variant="body2"
                sx={{
                  color: log.complete ? '#48bb78' : log.highlight ? '#38bdf8' : '#e2e8f0',
                  fontWeight: log.complete ? 'bold' : '500',
                }}
              >
                {log.text}
              </Typography>
              {log.subtext && (
                <Typography variant="caption" sx={{color: "#a0aec0", display: "block"}}>
                  {log.subtext} {log.distance && `(${log.distance}m)`}
                </Typography>
              )}
            </Box>
          ))
        )}
      </Box>
    </Paper>
  );
}