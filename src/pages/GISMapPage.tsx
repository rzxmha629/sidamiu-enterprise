import React from 'react';
import GISMap from '../components/GISMap';
import { useDepot } from '../hooks/useDepot';

export default function GISMapPage() {
  const { depots, isLoading } = useDepot();

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <GISMap
      depots={depots}
      language="id"
      onSelectDepot={(depot) => console.log('Select depot:', depot)}
    />
  );
}