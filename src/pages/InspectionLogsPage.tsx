import React from 'react';
import InspectionLogs from '../components/InspectionLogs';
import { useInspection } from '../hooks/useInspection';
import { useAuth } from '../contexts/AuthContext';

export default function InspectionLogsPage() {
  const { inspections, isLoading } = useInspection();
  const { user } = useAuth();

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <InspectionLogs
      inspections={inspections}
      language="id"
      currentUser={user || { id: '', name: '', email: '', role: 'admin', phone: '', avatar: '' }}
    />
  );
}