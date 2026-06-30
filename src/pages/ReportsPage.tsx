import React from 'react';
import Reports from '../components/Reports';
import { useDepot } from '../hooks/useDepot';
import { useInspection } from '../hooks/useInspection';
import { auditService } from '../services/audit.service';
import type { AuditLog } from '../types';

export default function ReportsPage() {
  const { depots, isLoading: depotsLoading } = useDepot();
  const { inspections, isLoading: inspectionsLoading } = useInspection();
  const [auditLogs, setAuditLogs] = React.useState<AuditLog[]>([]);

  React.useEffect(() => {
    const fetchLogs = async () => {
      try {
        const logs = await auditService.getAll();
        setAuditLogs(logs);
      } catch (error) {
        console.error('Failed to fetch audit logs:', error);
      }
    };
    fetchLogs();
  }, []);

  if (depotsLoading || inspectionsLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <Reports
      depots={depots}
      inspections={inspections}
      language="id"
      onAddAuditLog={(action, details) => console.log('Audit log:', action, details)}
    />
  );
}