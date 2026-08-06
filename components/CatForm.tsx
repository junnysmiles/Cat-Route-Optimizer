import React from 'react';
import { Paper, Typography, Box, TextField, MenuItem, Button } from '@mui/material';
import AddLocationAltIcon from '@mui/icons-material/AddLocationAlt';
import AddIcon from '@mui/icons-material/Add';
import { NODES } from '@/data/graphData';

interface CatFormProps {
  name: string;
  setName: (val: string) => void;
  location: string;
  setLocation: (val: string) => void;
  urgency: number;
  setUrgency: (val: number) => void;
  details: string;
  setDetails: (val: string) => void;
  handleAddCat: (e: React.FormEvent) => void;
  isSimulating: boolean;
}

export default function CatForm({
  name,
  setName,
  location,
  setLocation,
  urgency,
  setUrgency,
  details,
  setDetails,
  handleAddCat,
  isSimulating,
}: CatFormProps) {
  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3, border: '1px solid #edf2f7' }}>
      <Typography 
        variant="h6" 
        gutterBottom 
        sx={{ display: "flex", alignItems: "center", gap: 1, color: "#2c3e50"}}
      >
        <AddLocationAltIcon color="secondary" /> Add Cat to the Map
      </Typography>
      <Box component="form" onSubmit={handleAddCat} sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
        <TextField
          label="Cat Name"
          variant="outlined"
          size="small"
          fullWidth
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <TextField
          select
          label="Location"
          size="small"
          fullWidth
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          {Object.keys(NODES)
            .filter((n) => n !== 'Home Base')
            .map((loc) => (
              <MenuItem key={loc} value={loc}>
                {NODES[loc].label}
              </MenuItem>
            ))}
        </TextField>
        <TextField
          select
          label="Urgency Level"
          size="small"
          fullWidth
          value={urgency}
          onChange={(e) => setUrgency(Number(e.target.value))}
        >
          <MenuItem value={1}>Urgency 1 - High (Medication Needed)</MenuItem>
          <MenuItem value={3}>Urgency 3 - Medium (Health Checkup)</MenuItem>
          <MenuItem value={5}>Urgency 5 - Low (Friendly Treat)</MenuItem>
        </TextField>
        <TextField
          label="Care Details (e.g. Insulin, Checkup, etc.)"
          variant="outlined"
          size="small"
          fullWidth
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />
        <Button type="submit" variant="contained" color="secondary" disabled={isSimulating}>
          <AddIcon /> Add to Route
        </Button>
      </Box>
    </Paper>
  );
}