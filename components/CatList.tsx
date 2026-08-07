import React from 'react';
import type { Cat } from '@/types/cat-route';
import {
  Paper,
  Typography,
  Box,
  List,
  ListItem,
  ListItemText,
  Chip,
  IconButton,
  Divider,
  Button,
} from '@mui/material';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import RestartAltIcon from '@mui/icons-material/RestartAlt';

interface CatListProps {
  catVisits: Cat[];
  handleRemoveCat: (id: string) => void;
  runSimulation: () => void;
  resetAll: () => void;
  isSimulating: boolean;
}

export default function CatList({
  catVisits,
  handleRemoveCat,
  runSimulation,
  resetAll,
  isSimulating,
}: CatListProps) {
  const getUrgencyColor = (urgency: number) => {
    switch (urgency) {
      case 1:
        return 'error';
      case 3:
        return 'warning';
      default:
        return 'success';
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 3, border: '1px solid #edf2f7' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography 
          variant="h6"
          component="h2"
          sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#2c3e50' }}
        >
          <FormatListNumberedIcon color="secondary" /> Pending Visits ({catVisits.length})
        </Typography>
        <Button
          size="small"
          color="inherit"
          startIcon={<RestartAltIcon />}
          onClick={resetAll}
          disabled={isSimulating}
        >
          Reset
        </Button>
      </Box>

      {catVisits.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ py: 2, textAlign: 'center' }}>
          No visits added yet. Add a cat to calculate the optimal pet-sitter route.
        </Typography>
      ) : (
        <List disablePadding>
          {catVisits.map((cat, index) => (
            <React.Fragment key={cat.id}>
              {index > 0 && <Divider />}
              <ListItem
                secondaryAction={
                  <IconButton
                    edge="end"
                    aria-label="delete"
                    onClick={() => handleRemoveCat(cat.id)}
                    disabled={isSimulating}
                  >
                    <DeleteOutlinedIcon color="action" />
                  </IconButton>
                }
                sx={{ px: 0, py: 1.5 }}
              >
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                      <Typography sx={{ fontWeight: 'bold' }}>{cat.name}</Typography>
                      <Chip
                        label={`Urgency ${cat.urgency}`}
                        size="small"
                        color={getUrgencyColor(cat.urgency)}
                        variant="outlined"
                      />
                    </Box>
                  }
                  secondary={
                    <Typography variant="body2" color="text.secondary">
                      {cat.location} {cat.details ? `• ${cat.details}` : ''}
                    </Typography>
                  }
                />
              </ListItem>
            </React.Fragment>
          ))}
        </List>
      )}

      <Box sx={{ mt: 3 }}>
        <Button
          variant="contained"
          color="secondary"
          fullWidth
          size="large"
          startIcon={<PlayArrowIcon />}
          onClick={runSimulation}
          disabled={isSimulating || catVisits.length === 0}
        >
          {isSimulating ? 'Calculating Route...' : 'Find Optimal Route'}
        </Button>
      </Box>
    </Paper>
  );
}