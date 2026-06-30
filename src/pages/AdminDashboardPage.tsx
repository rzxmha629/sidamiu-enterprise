import React from 'react';
import AdminDashboard from '../components/AdminDashboard';
import { useDepot } from '../hooks/useDepot';
import { useInspection } from '../hooks/useInspection';
import { auditService } from '../services/audit.service';
import type { AuditLog } from '../types';

export default function AdminDashboardPage() {
  const { depots, isLoading: depotsLoading } = useDepot();
  const { inspections, isLoading: inspectionsLoading } = useInspection();
  const [auditLogs, setAuditLogs] = React.useState<AuditLog[]>([]);
  const [logsLoading, setLogsLoading] = React.useState(false);

  React.useEffect(() => {
    const fetchLogs = async () => {
      setLogsLoading(true);
      try {
        const logs = await auditService.getAll();
        setAuditLogs(logs);
      } catch (error) {
        console.error('Failed to fetch audit logs:', error);
      } finally {
        setLogsLoading(false);
      }
    };
    fetchLogs();
  }, []);

  if (depotsLoading || inspectionsLoading || logsLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <AdminDashboard
      depots={depots}
      inspections={inspections}
      logs={auditLogs}
      language="id"
      onNavigateToView={(view) => console.log('Navigate to:', view)}
      onSelectDepot={(depot) => console.log('Select depot:', depot)}
    />
  );
}