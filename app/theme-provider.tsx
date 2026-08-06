'use client';

import React from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

// Custom Light Theme
const lightTheme = createTheme({
  palette: {
    mode: 'light',
    background: {
      default: '#f4f7f6', // Light gray background
      paper: '#ffffff',   // Clean white card paper
    },
    primary: {
      main: '#2b6cb0', // Deep blue
    },
    success: {
      main: '#48bb78', // Mint green
    },
    error: {
      main: '#e53e3e', // Red badge
    },
    warning: {
      main: '#ed8936', // Orange badge
    },
    info: {
      main: '#4299e1', // Light blue badge
    },
  },
  typography: {
    fontFamily: '"Segoe UI", "Inter", Roboto, sans-serif',
  },
  shape: {
    borderRadius: 12,
  },
});

export default function MUIProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={lightTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}