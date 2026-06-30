import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  QrCode, 
  MapPin, 
  Phone, 
  CheckCircle, 
  AlertTriangle, 
  Trash2, 
  X,
  Printer,
  ChevronDown,
  Sparkles,
  Link2
} from 'lucide-react';
import { Depot, DepotStatus } from '../types';

interface DepotMasterProps {
  depots: Depot[];
  onAddDepot: (depot: Omit<Depot, 'id' | 'qrCode'>) => void;
  onEditDepot: (depot: Depot) => void;
  onDeleteDepot: (id: string) => void;
  language: 'id' | 'en';
  onScanQR: (qrCode: string) => void;
}

export default function DepotMaster({
  depots,
  onAddDepot,
  onEditDepot,
  onDeleteDepot,
  language,
  onScanQR
}: DepotMasterProps) {
  const isId = language === 'id';

  // State
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [districtFilter, setDistrictFilter] = useState<string>('all');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingDepot, setEditingDepot] = useState<Depot | null>(null);
  const [showQRModal, setShowQRModal] = useState<Depot | null>(null);

  // Form Fields
  const [name, setName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [address, setAddress] = useState('');
  const [district, setDistrict] = useState('Kecamatan Gubeng');
  const [village, setVillage] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [waterSource, setWaterSource] = useState('Mata Air Prigen (Tangki)');
  const [businessLicense, setBusinessLicense] = useState('');
  const [latitude, setLatitude] = useState(-7.2692);
  const [longitude, setLongitude] = useState(112.7681);
  const [photo, setPhoto] = useState('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400');
  const [status, setStatus] = useState<DepotStatus>('sehat');

  // Load editing values
  const handleOpenEdit = (depot: Depot) => {
    setEditingDepot(depot);
    setName(depot.name);
    setOwnerName(depot.ownerName);
    setAddress(depot.address);
    setDistrict(depot.district);
    setVillage(depot.village);
    setPhoneNumber(depot.phoneNumber);
    setWaterSource(depot.waterSource);
    setBusinessLicense(depot.businessLicense);
    setLatitude(depot.latitude);
    setLongitude(depot.longitude);
    setPhoto(depot.photo);
    setStatus(depot.status);
    setIsDrawerOpen(true);
  };

  const handleOpenAdd = () => {
    setEditingDepot(null);
    setName('');
    setOwnerName('');
    setAddress('');
    setDistrict('Kecamatan Gubeng');
    setVillage('');
    setPhoneNumber('');
    setWaterSource('Mata Air Prigen (Tangki)');
    setBusinessLicense('');
    setLatitude(-7.2692);
    setLongitude(112.7681);
    setPhoto('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400');
    setStatus('sehat');
    setIsDrawerOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !ownerName || !address) return;

    const payload = {
      name,
      ownerName,
      address,
      province: 'Jawa Timur',
      city: 'Surabaya',
      district,
      village,
      latitude: Number(latitude),
      longitude: Number(longitude),
      phoneNumber,
      waterSource,
      businessLicense,
      photo,
      status
    };

    if (editingDepot) {
      onEditDepot({
        ...editingDepot,
        ...payload
      });
    } else {
      onAddDepot(payload);
    }
    setIsDrawerOpen(false);
  };

  const handleSimulateScan = (qrCode: string) => {
    onScanQR(qrCode);
  };

  // Filter & Search Logic
  const filteredDepots = depots.filter(depot => {
    const matchesSearch = 
      depot.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      depot.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      depot.address.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || depot.status === statusFilter;
    const matchesDistrict = districtFilter === 'all' || depot.district === districtFilter;

    return matchesSearch && matchesStatus && matchesDistrict;
  });

  return (
    <div id="depot-master" className="space-y-6 animate-fade-in p-1">
      
      {/* Upper header action row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isId ? 'Pangkalan Data Master Depot' : 'Master Refill Depot Ledger'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isId ? 'Kelola rekam legalitas, koordinat GIS, status kelayakan, serta QR Code publik.' : 'Control licensing data, GPS anchors, hygiene flags, and secure QR credentials.'}
          </p>
        </div>
        
        <button 
          onClick={handleOpenAdd}
          className="bg-[#0A4DA2] hover:bg-[#1976D2] text-white px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide shadow-md shadow-blue-900/10 hover:shadow-lg transition-all flex items-center space-x-2 self-start"
        >
          <Plus className="w-4 h-4" />
          <span>{isId ? 'Registrasi Depot Baru' : 'Register New Depot'}</span>
        </button>
      </div>

      {/* FILTER & SEARCH ROW */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm flex flex-col md:flex-row gap-4 items-center">
        {/* Search */}
        <div className="flex-1 w-full relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder={isId ? 'Cari berdasarkan nama depot, pemilik, atau alamat...' : 'Search by depot name, owner, coordinates...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 pl-9 pr-4 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 dark:text-slate-100"
          />
        </div>

        {/* Status Filter */}
        <div className="w-full md:w-48 relative">
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full appearance-none bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 dark:text-slate-300 font-semibold"
          >
            <option value="all">{isId ? 'Semua Status Kelayakan' : 'All Compliance States'}</option>
            <option value="sehat">{isId ? 'Sehat (Laik)' : 'Healthy Status'}</option>
            <option value="perlu_pembinaan">{isId ? 'Perlu Pembinaan' : 'Needs Guidance'}</option>
            <option value="tidak_sehat">{isId ? 'Tidak Sehat (Teguran)' : 'Critical (Unhealthy)'}</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
        </div>

        {/* District Filter */}
        <div className="w-full md:w-56 relative">
          <select 
            value={districtFilter}
            onChange={(e) => setDistrictFilter(e.target.value)}
            className="w-full appearance-none bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 dark:text-slate-300 font-semibold"
          >
            <option value="all">{isId ? 'Semua Kecamatan' : 'All Subdivisions'}</option>
            <option value="Kecamatan Gubeng">Kecamatan Gubeng</option>
            <option value="Kecamatan Tambaksari">Kecamatan Tambaksari</option>
            <option value="Kecamatan Tegalsari">Kecamatan Tegalsari</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
        </div>
      </div>

      {/* TABLE / LIST COMPONENT */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-900 border-b border-slate-150 dark:border-slate-700 text-[10px] font-mono uppercase tracking-widest text-slate-400">
                <th className="p-4.5 pl-6">{isId ? 'Nama Depot & Legalitas' : 'Depot Profile'}</th>
                <th className="p-4.5">{isId ? 'Pemilik & Telepon' : 'Owner/Contact'}</th>
                <th className="p-4.5">{isId ? 'Wilayah Administratif' : 'Location / Coordinates'}</th>
                <th className="p-4.5 text-center">{isId ? 'Pemeriksaan Terakhir' : 'Last Audit'}</th>
                <th className="p-4.5 text-center">{isId ? 'Status' : 'Compliance'}</th>
                <th className="p-4.5 pr-6 text-center">{isId ? 'Aksi Pengaturan' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-150 dark:divide-slate-700 text-xs text-slate-700 dark:text-slate-200">
              {filteredDepots.map((depot) => (
                <tr key={depot.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-700/20 transition-all">
                  
                  {/* Photo & Name */}
                  <td className="p-4.5 pl-6 flex items-center space-x-3.5">
                    <img 
                      src={depot.photo} 
                      alt={depot.name} 
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-xl object-cover border border-slate-200/60 flex-shrink-0"
                    />
                    <div className="text-left">
                      <span className="font-sans font-bold text-slate-800 dark:text-slate-100 text-sm block leading-tight">{depot.name}</span>
                      <span className="text-[10px] font-mono text-slate-400 block mt-1">{depot.businessLicense || 'NIB-91200XXXX'}</span>
                    </div>
                  </td>

                  {/* Owner & phone */}
                  <td className="p-4.5">
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{depot.ownerName}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5 flex items-center space-x-1">
                      <Phone className="w-3 h-3 text-slate-400" />
                      <span>{depot.phoneNumber}</span>
                    </p>
                  </td>

                  {/* Administrative district */}
                  <td className="p-4.5 text-left">
                    <p className="truncate max-w-[180px] font-medium text-slate-700 dark:text-slate-300">{depot.address}</p>
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wide block mt-1">
                      {depot.district} &bull; {depot.village}
                    </span>
                  </td>

                  {/* Last Score & Date */}
                  <td className="p-4.5 text-center">
                    {depot.lastScore ? (
                      <div className="inline-block text-center">
                        <span className={`text-xs font-bold ${depot.lastScore >= 80 ? 'text-emerald-600' : depot.lastScore >= 60 ? 'text-amber-500' : 'text-red-500'}`}>
                          {depot.lastScore}%
                        </span>
                        <p className="text-[10px] font-mono text-slate-400 leading-none mt-1">{depot.lastInspectionDate}</p>
                      </div>
                    ) : (
                      <span className="text-[10px] font-mono text-slate-400 uppercase">{isId ? 'BELUM DIPERIKSA' : 'NO INSPECTION'}</span>
                    )}
                  </td>

                  {/* Health status badge */}
                  <td className="p-4.5 text-center">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold tracking-tight uppercase ${
                      depot.status === 'sehat' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' :
                      depot.status === 'perlu_pembinaan' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                      'bg-red-50 text-red-700 border border-red-100'
                    }`}>
                      {depot.status === 'sehat' ? (isId ? 'Sehat' : 'Healthy') :
                       depot.status === 'perlu_pembinaan' ? (isId ? 'Pembinaan' : 'Guidance') :
                       (isId ? 'Teguran' : 'Danger')}
                    </span>
                  </td>

                  {/* Actions column */}
                  <td className="p-4.5 pr-6 text-center">
                    <div className="flex items-center justify-center space-x-2">
                      <button 
                        onClick={() => handleOpenEdit(depot)}
                        className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-700 hover:bg-blue-50 dark:hover:bg-blue-900 text-slate-500 hover:text-blue-600 transition-colors"
                        title={isId ? 'Ubah Data' : 'Edit data'}
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setShowQRModal(depot)}
                        className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-700 hover:bg-emerald-50 dark:hover:bg-emerald-900 text-slate-500 hover:text-emerald-600 transition-colors"
                        title={isId ? 'Cetak QR Code' : 'Generate QR Sticker'}
                      >
                        <QrCode className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => onDeleteDepot(depot.id)}
                        className="p-1.5 rounded-lg bg-slate-50 dark:bg-slate-700 hover:bg-red-50 dark:hover:bg-red-900 text-slate-500 hover:text-red-600 transition-colors"
                        title={isId ? 'Hapus' : 'Delete'}
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>

                </tr>
              ))}

              {filteredDepots.length === 0 && (
                <tr>
                  <td colSpan={6} className="text-center p-12 text-slate-400">
                    {isId ? 'Tidak menemukan data depot yang cocok.' : 'No water depots matching search requirements.'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* FLOATING DRAWER FOR ADD / EDIT (Glassmorphic Slide-in) */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs"
            onClick={() => setIsDrawerOpen(false)}
          />
          {/* Drawer Element */}
          <div className="relative w-full max-w-lg h-full bg-white dark:bg-slate-800 shadow-2xl z-10 flex flex-col justify-between overflow-y-auto">
            
            {/* Header */}
            <div className="px-6 py-4.5 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
              <span className="font-sans font-bold text-base text-slate-800 dark:text-white">
                {editingDepot ? (isId ? 'Edit Registrasi Depot' : 'Edit Depot Registration') : (isId ? 'Registrasi Depot Air Baru' : 'Register New Depot')}
              </span>
              <button onClick={() => setIsDrawerOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Fields Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4 flex-1 text-left">
              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">{isId ? 'Nama Depot Air Minum' : 'Water Depot Name'}</label>
                <input 
                  type="text" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Depot Tirta Kencana"
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-xl text-xs text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">{isId ? 'Nama Pemilik' : 'Owner Name'}</label>
                  <input 
                    type="text" 
                    value={ownerName} 
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="e.g. Bambang Riyadi"
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-xl text-xs text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                    required
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">{isId ? 'Nomor Telepon' : 'Contact Phone'}</label>
                  <input 
                    type="text" 
                    value={phoneNumber} 
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="e.g. +62 812-xxxx"
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-xl text-xs text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">{isId ? 'Alamat Lengkap Depot' : 'Complete Street Address'}</label>
                <input 
                  type="text" 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="e.g. Jl. Dinoyo No. 135"
                  className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-xl text-xs text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">Kecamatan</label>
                  <select 
                    value={district} 
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-xl text-xs text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="Kecamatan Gubeng">Kecamatan Gubeng</option>
                    <option value="Kecamatan Tambaksari">Kecamatan Tambaksari</option>
                    <option value="Kecamatan Tegalsari">Kecamatan Tegalsari</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">Kelurahan</label>
                  <input 
                    type="text" 
                    value={village} 
                    onChange={(e) => setVillage(e.target.value)}
                    placeholder="e.g. Mojo"
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-xl text-xs text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">Latitude (GIS)</label>
                  <input 
                    type="number" 
                    step="any" 
                    value={latitude} 
                    onChange={(e) => setLatitude(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-xl text-xs text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">Longitude (GIS)</label>
                  <input 
                    type="number" 
                    step="any" 
                    value={longitude} 
                    onChange={(e) => setLongitude(Number(e.target.value))}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-xl text-xs text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">{isId ? 'Sumber Air Baku' : 'Raw Water Source'}</label>
                  <input 
                    type="text" 
                    value={waterSource} 
                    onChange={(e) => setWaterSource(e.target.value)}
                    placeholder="Mata Air Prigen (Tangki)"
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-xl text-xs text-slate-800 dark:text-white"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">{isId ? 'Izin Usaha (NIB)' : 'Business NIB Code'}</label>
                  <input 
                    type="text" 
                    value={businessLicense} 
                    onChange={(e) => setBusinessLicense(e.target.value)}
                    placeholder="NIB-XXXXXX"
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-xl text-xs text-slate-800 dark:text-white"
                  />
                </div>
              </div>

              {editingDepot && (
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block mb-1.5">{isId ? 'Status Kelayakan Paksa' : 'Force Compliance State'}</label>
                  <select 
                    value={status} 
                    onChange={(e) => setStatus(e.target.value as DepotStatus)}
                    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2 rounded-xl text-xs text-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none font-semibold"
                  >
                    <option value="sehat">{isId ? 'Sehat (Laik)' : 'Healthy'}</option>
                    <option value="perlu_pembinaan">{isId ? 'Perlu Pembinaan' : 'Needs Guidance'}</option>
                    <option value="tidak_sehat">{isId ? 'Tidak Sehat' : 'Unhealthy'}</option>
                  </select>
                </div>
              )}
            </form>

            {/* Footer triggers */}
            <div className="px-6 py-4.5 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 flex space-x-3">
              <button 
                type="button" 
                onClick={() => setIsDrawerOpen(false)}
                className="flex-1 bg-white border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 py-2 rounded-xl text-xs font-semibold"
              >
                {isId ? 'Batal' : 'Cancel'}
              </button>
              <button 
                type="button" 
                onClick={handleSubmit}
                className="flex-1 bg-[#0A4DA2] hover:bg-[#1976D2] text-white py-2 rounded-xl text-xs font-bold shadow-md shadow-blue-900/10"
              >
                {isId ? 'Simpan Data' : 'Save Changes'}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* QR CODE VIEW STICKER MODAL */}
      {showQRModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={() => setShowQRModal(null)} />
          
          <div className="relative bg-white text-slate-800 rounded-3xl p-8 max-w-sm w-full shadow-2xl z-10 border border-slate-100 text-center space-y-6">
            
            <button onClick={() => setShowQRModal(null)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700">
              <X className="w-5 h-5" />
            </button>

            {/* Printable Frame Area */}
            <div className="border-4 border-double border-slate-300 p-6 rounded-2xl space-y-4">
              <div className="flex items-center justify-center space-x-1">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <span className="text-[10px] font-mono uppercase tracking-widest font-extrabold text-[#0A4DA2]">Dinas Kesehatan Kota</span>
              </div>
              <h2 className="text-sm font-sans font-extrabold text-slate-900 uppercase">{isId ? 'STIKER INSPEKSI RESMI' : 'OFFICIAL SANITARY DECAL'}</h2>
              
              {/* QR Image Mock */}
              <div className="mx-auto w-40 h-40 bg-slate-100 border-2 border-slate-200 rounded-xl flex flex-col items-center justify-center relative p-2 shadow-inner group">
                <div className="absolute inset-0 flex items-center justify-center bg-white/95 group-hover:bg-transparent transition-all duration-300 flex-col space-y-2 p-2">
                  <QrCode className="w-20 h-20 text-[#0A4DA2] group-hover:scale-95 transition-transform" />
                  <span className="text-[8px] font-mono tracking-wide text-slate-500 uppercase">{showQRModal.qrCode}</span>
                </div>
              </div>

              <div className="text-center">
                <span className="text-base font-sans font-extrabold text-slate-900 block leading-tight">{showQRModal.name}</span>
                <p className="text-[10px] font-mono text-slate-400 uppercase mt-1">NIB: {showQRModal.businessLicense || 'NIB-91200XXXX'}</p>
              </div>

              <div className={`py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                showQRModal.status === 'sehat' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
              }`}>
                {showQRModal.status === 'sehat' ? (isId ? 'LAIK HIGIENE SANITASI' : 'PASSED INSPECTION') : (isId ? 'PERLU PEMBINAAN' : 'UNDER GUIDANCE')}
              </div>
            </div>

            {/* Print trigger and simulation launch */}
            <div className="flex space-x-3.5">
              <button 
                onClick={() => handleSimulateScan(showQRModal.qrCode)}
                className="flex-1 bg-blue-50 hover:bg-blue-100 text-[#0A4DA2] py-2.5 rounded-xl text-xs font-bold tracking-tight flex items-center justify-center space-x-1.5"
              >
                <Link2 className="w-4 h-4" />
                <span>{isId ? 'Scan Stiker' : 'Scan Sticker'}</span>
              </button>
              <button 
                onClick={() => window.print()}
                className="flex-1 bg-[#0A4DA2] hover:bg-[#1976D2] text-white py-2.5 rounded-xl text-xs font-extrabold tracking-tight flex items-center justify-center space-x-1.5"
              >
                <Printer className="w-4 h-4" />
                <span>{isId ? 'Cetak Stiker' : 'Print Decal'}</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
