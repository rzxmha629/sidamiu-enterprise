import { useState, useEffect, useCallback } from 'react';
import { depotService } from '../services/depot.service';
import type { Depot, CreateDepotDto, UpdateDepotDto } from '../types';

export function useDepot() {
  const [depots, setDepots] = useState<Depot[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDepots = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await depotService.getAll();
      setDepots(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch depots');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createDepot = useCallback(async (data: CreateDepotDto): Promise<Depot> => {
    setError(null);
    try {
      const newDepot = await depotService.create(data);
      setDepots(prev => [...prev, newDepot]);
      return newDepot;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create depot';
      setError(message);
      throw err;
    }
  }, []);

  const updateDepot = useCallback(async (id: string, data: UpdateDepotDto): Promise<Depot> => {
    setError(null);
    try {
      const updated = await depotService.update(id, data);
      setDepots(prev => prev.map(d => d.id === id ? updated : d));
      return updated;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to update depot';
      setError(message);
      throw err;
    }
  }, []);

  const deleteDepot = useCallback(async (id: string): Promise<void> => {
    setError(null);
    try {
      await depotService.delete(id);
      setDepots(prev => prev.filter(d => d.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete depot';
      setError(message);
      throw err;
    }
  }, []);

  useEffect(() => {
    fetchDepots();
  }, [fetchDepots]);

  return {
    depots,
    isLoading,
    error,
    fetchDepots,
    createDepot,
    updateDepot,
    deleteDepot,
  };
}