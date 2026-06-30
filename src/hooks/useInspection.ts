import { useState, useEffect, useCallback } from 'react';
import { inspectionService } from '../services/inspection.service';
import type { Inspection, CreateInspectionDto } from '../types';

export function useInspection() {
  const [inspections, setInspections] = useState<Inspection[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchInspections = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await inspectionService.getAll();
      setInspections(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch inspections');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createInspection = useCallback(async (data: CreateInspectionDto): Promise<Inspection> => {
    setError(null);
    try {
      const newInspection = await inspectionService.create(data);
      setInspections(prev => [newInspection, ...prev]);
      return newInspection;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create inspection';
      setError(message);
      throw err;
    }
  }, []);

  const getByDepotId = useCallback(async (depotId: string): Promise<Inspection[]> => {
    try {
      return await inspectionService.getByDepotId(depotId);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch depot inspections';
      setError(message);
      throw err;
    }
  }, []);

  const getByOfficerId = useCallback(async (officerId: string): Promise<Inspection[]> => {
    try {
      return await inspectionService.getByOfficerId(officerId);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to fetch officer inspections';
      setError(message);
      throw err;
    }
  }, []);

  useEffect(() => {
    fetchInspections();
  }, [fetchInspections]);

  return {
    inspections,
    isLoading,
    error,
    fetchInspections,
    createInspection,
    getByDepotId,
    getByOfficerId,
  };
}