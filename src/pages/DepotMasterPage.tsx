import React from 'react';
import DepotMaster from '../components/DepotMaster';
import { useDepot } from '../hooks/useDepot';
import type { Depot } from '../types';

export default function DepotMasterPage() {
  const { depots, isLoading, createDepot, updateDepot, deleteDepot } = useDepot();

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Loading...</div>;
  }

  const handleEditDepot = async (depot: Depot) => {
    const { id, qrCode, ...updateData } = depot;
    await updateDepot(id, updateData);
  };

  return (
    <DepotMaster
      depots={depots}
      onAddDepot={createDepot}
      onEditDepot={handleEditDepot}
      onDeleteDepot={deleteDepot}
      language="id"
      onScanQR={(qrCode) => console.log('Scan QR:', qrCode)}
    />
  );
}