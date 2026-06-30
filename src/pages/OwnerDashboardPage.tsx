import React from 'react';
import OwnerDashboard from '../components/OwnerDashboard';
import { useDepot } from '../hooks/useDepot';
import { useInspection } from '../hooks/useInspection';

export default function OwnerDashboardPage() {
  const { depots, isLoading: depotsLoading } = useDepot();
  const { inspections, isLoading: inspectionsLoading } = useInspection();

  if (depotsLoading || inspectionsLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <OwnerDashboard
      depots={depots}
      inspections={inspections}
      language="id"
      currentUserEmail="joko@depotsari.com"
      onPrintCertificate={(depot) => console.log('Print certificate:', depot)}
    />
  );
}