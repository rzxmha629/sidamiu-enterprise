import React from 'react';
import DigitalIKLForm from '../components/DigitalIKLForm';
import { useDepot } from '../hooks/useDepot';
import { useInspection } from '../hooks/useInspection';
import { useAuth } from '../contexts/AuthContext';

export default function DigitalIKLFormPage() {
  const { depots, isLoading: depotsLoading } = useDepot();
  const { createInspection } = useInspection();
  const { user } = useAuth();

  if (depotsLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <DigitalIKLForm
      depots={depots}
      onAddInspection={createInspection}
      language="id"
      activeOfficerId={user?.id || ''}
      activeOfficerName={user?.name || ''}
      onNavigateToView={(view) => console.log('Navigate to:', view)}
    />
  );
}