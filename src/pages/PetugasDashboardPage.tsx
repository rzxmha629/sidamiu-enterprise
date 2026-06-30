import React from 'react';
import PetugasDashboard from '../components/PetugasDashboard';
import { useDepot } from '../hooks/useDepot';
import { useInspection } from '../hooks/useInspection';

export default function PetugasDashboardPage() {
  const { depots, isLoading: depotsLoading } = useDepot();
  const { inspections, isLoading: inspectionsLoading } = useInspection();

  if (depotsLoading || inspectionsLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <PetugasDashboard
      depots={depots}
      inspections={inspections}
      language="id"
      activeOfficerId="user_petugas_1"
      onStartInspection={(depotId) => console.log('Start inspection:', depotId)}
      onNavigateToView={(view) => console.log('Navigate to:', view)}
    />
  );
}