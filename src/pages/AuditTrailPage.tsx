import React from 'react';
import AuditTrail from '../components/AuditTrail';
import { auditService } from '../services/audit.service';
import type { AuditLog } from '../types';

export default function AuditTrailPage() {
  const [auditLogs, setAuditLogs] = React.useState<AuditLog[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);

  React.useEffect(() => {
    const fetchLogs = async () => {
      setIsLoading(true);
      try {
        const logs = await auditService.getAll();
        setAuditLogs(logs);
      } catch (error) {
        console.error('Failed to fetch audit logs:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchLogs();
  }, []);

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  return (
    <AuditTrail
      auditLogs={auditLogs}
      language="id"
      onClearLogs={() => console.log('Clear logs')}
    />
  );
}