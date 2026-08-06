'use client';

import React from 'react';
import { useCatRoute } from '@/hooks/useCatRoute';
import Header from '@/components/header/header';
import CatForm from '@/components/CatForm';
import CatList from '@/components/CatList';
import MapCanvas from '@/components/MapCanvas';
import RouteLog from '@/components/RouteLog';
import { Container, Grid } from '@mui/material';

export default function CatRouteApp() {
  const {
    name,
    setName,
    location,
    setLocation,
    urgency,
    setUrgency,
    details,
    setDetails,
    isSimulating,
    logs,
    canvasRef,
    handleAddCat,
    handleRemoveCat,
    catVisits,
    runSimulation,
    resetAll,
  } = useCatRoute();

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Header />
      <Grid container spacing={3} sx={{ alignItems: 'flex-start' }}>
        {/* Left Column: Add Cat Form & Pending Cat List */}
        <Grid size={{ xs: 12, lg: 5 }}>
          <CatForm
            name={name}
            setName={setName}
            location={location}
            setLocation={setLocation}
            urgency={urgency}
            setUrgency={setUrgency}
            details={details}
            setDetails={setDetails}
            handleAddCat={handleAddCat}
            isSimulating={isSimulating}
          />
          <CatList
            catVisits={catVisits}
            handleRemoveCat={handleRemoveCat}
            runSimulation={runSimulation}
            resetAll={resetAll}
            isSimulating={isSimulating}
          />
        </Grid>

        {/* Right Column: Canvas Map + Route Terminal Log */}
        <Grid size={{ xs: 12, lg: 7 }} sx={{ position: { lg: 'sticky' }, top: { lg: 24 } }}>
          {/* Neighbourhood Map Canvas & Route Log Terminal Output */}
          <MapCanvas canvasRef={canvasRef} />
          <RouteLog logs={logs} />
        </Grid>
      </Grid>
    </Container>
  );
}