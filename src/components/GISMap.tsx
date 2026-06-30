import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Map, 
  Search, 
  Filter, 
  MapPin, 
  Info, 
  CheckCircle, 
  AlertTriangle, 
  User, 
  Calendar, 
  Compass,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { Depot } from '../types';

interface GISMapProps {
  depots: Depot[];
  language: 'id' | 'en';
  onSelectDepot: (depot: Depot) => void;
}

export default function GISMap({ depots, language, onSelectDepot }: GISMapProps) {
  const isId = language === 'id';

  // Filters State
  const [districtFilter, setDistrictFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNode, setSelectedNode] = useState<Depot | null>(depots[0]);
  const [zoomLevel, setZoomLevel] = useState(1);

  // Filter logic
  const filteredNodes = depots.filter(node => {
    const matchesSearch = 
      node.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      node.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      node.address.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDistrict = districtFilter === 'all' || node.district === districtFilter;
    const matchesStatus = statusFilter === 'all' || node.status === statusFilter;

    return matchesSearch && matchesDistrict && matchesStatus;
  });

  // Calculate coordinates mapping to fit in SVG viewBox [0, 0, 500, 280]
  // Surabaya center is around Lat -7.26, Lng 112.75
  // Map coordinates to SVG bounding dimensions
  const getMapCoords = (lat: number, lng: number) => {
    const latMin = -7.29;
    const latMax = -7.24;
    const lngMin = 112.72;
    const lngMax = 112.79;

    const x = ((lng - lngMin) / (lngMax - lngMin)) * 500;
    // Invert Y because SVG coordinates go down
    const y = 280 - ((lat - latMin) / (latMax - latMin)) * 280;

    return { x, y };
  };

  const handleZoomIn = () => setZoomLevel(prev => Math.min(prev + 0.25, 2));
  const handleZoomOut = () => setZoomLevel(prev => Math.max(prev - 0.25, 0.75));

  return (
    <div id="gis-command-center" className="space-y-6 animate-fade-in p-1">
      
      {/* Header title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-left">
          <h1 className="text-2xl font-sans font-extrabold text-slate-900 dark:text-white tracking-tight">
            {isId ? 'Pusat Pemetaan Geospasial GIS' : 'GIS Geospatial Command Center'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {isId ? 'Peta kendali sebaran depot air minum berdasarkan tingkat kelayakan klinis secara real-time.' : 'Geospatial distribution grid mapping drinking water safety levels.'}
          </p>
        </div>
      </div>

      {/* FILTER PANEL ROW */}
      <div className="bg-white dark:bg-slate-800 p-4.5 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm flex flex-col lg:flex-row gap-4 items-center">
        
        {/* Search Input */}
        <div className="flex-1 w-full relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder={isId ? 'Cari depot, alamat atau pemilik...' : 'Search coordinates, depot flags...'}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 pl-10 pr-4 py-2.5 rounded-xl text-xs text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* District select */}
        <div className="w-full lg:w-48 relative">
          <select 
            value={districtFilter}
            onChange={(e) => setDistrictFilter(e.target.value)}
            className="w-full appearance-none bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 dark:text-slate-300 font-bold"
          >
            <option value="all">{isId ? 'Semua Kecamatan' : 'All Districts'}</option>
            <option value="Kecamatan Gubeng">Kecamatan Gubeng</option>
            <option value="Kecamatan Tambaksari">Kecamatan Tambaksari</option>
            <option value="Kecamatan Tegalsari">Kecamatan Tegalsari</option>
          </select>
        </div>

        {/* Status select */}
        <div className="w-full lg:w-44 relative">
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full appearance-none bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3.5 py-2.5 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 dark:text-slate-300 font-bold"
          >
            <option value="all">{isId ? 'Semua Kategori' : 'All Statuses'}</option>
            <option value="sehat">{isId ? 'Sehat (Hijau)' : 'Healthy (Green)'}</option>
            <option value="perlu_pembinaan">{isId ? 'Pembinaan (Kuning)' : 'Guidance (Yellow)'}</option>
            <option value="tidak_sehat">{isId ? 'Tidak Layak (Merah)' : 'Unhealthy (Red)'}</option>
          </select>
        </div>
      </div>

      {/* CORE MAP VIEW GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Interactive Visual Map Card (Left: 8/12 cols) */}
        <div className="lg:col-span-8 bg-slate-950 dark:bg-slate-950 border border-slate-900 rounded-3xl overflow-hidden relative min-h-[380px] flex flex-col justify-between shadow-inner">
          
          {/* Compass Rose Header Overlay */}
          <div className="absolute top-4 left-4 z-10 flex items-center space-x-2 text-white/60 pointer-events-none">
            <Compass className="w-5 h-5 animate-spin" style={{ animationDuration: '20s' }} />
            <span className="text-[10px] font-mono tracking-widest uppercase">Surabaya Digital Command Grid</span>
          </div>

          {/* Zoom controls */}
          <div className="absolute top-4 right-4 z-10 flex flex-col space-y-1.5">
            <button 
              onClick={handleZoomIn}
              className="w-8 h-8 bg-slate-900/80 backdrop-blur-md border border-white/10 text-white/80 rounded-lg hover:bg-slate-800 flex items-center justify-center transition-colors shadow-lg"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button 
              onClick={handleZoomOut}
              className="w-8 h-8 bg-slate-900/80 backdrop-blur-md border border-white/10 text-white/80 rounded-lg hover:bg-slate-800 flex items-center justify-center transition-colors shadow-lg"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
          </div>

          {/* Map Vector Stage */}
          <div className="flex-1 flex items-center justify-center relative p-8">
            
            {/* SVG Interactive Map representation */}
            <svg 
              className="w-full max-w-[500px] h-full max-h-[280px] overflow-visible" 
              viewBox="0 0 500 280"
              style={{ transform: `scale(${zoomLevel})`, transition: 'transform 0.3s ease' }}
            >
              {/* Grid Background Line overlay */}
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <line x1="0" y1="0" x2="20" y2="0" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                  <line x1="0" y1="0" x2="0" y2="20" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />

              {/* District Area Paths */}
              {/* Kecamatan Wonokromo */}
              <polygon points="50,40 180,30 160,110 40,120" fill="rgba(10, 77, 162, 0.04)" stroke="rgba(0,198,255,0.08)" strokeWidth="1" />
              {/* Kecamatan Gubeng */}
              <polygon points="180,30 350,20 330,130 160,110" fill="rgba(10, 77, 162, 0.04)" stroke="rgba(0,198,255,0.08)" strokeWidth="1" />
              {/* Kecamatan Tegalsari */}
              <polygon points="350,20 480,50 450,150 330,130" fill="rgba(10, 77, 162, 0.04)" stroke="rgba(0,198,255,0.08)" strokeWidth="1" />
              {/* Kecamatan Tambaksari */}
              <polygon points="80,120 220,110 200,220 50,230" fill="rgba(10, 77, 162, 0.04)" stroke="rgba(0,198,255,0.08)" strokeWidth="1" />
              {/* Kecamatan Rungkut */}
              <polygon points="220,110 450,150 420,240 200,220" fill="rgba(10, 77, 162, 0.04)" stroke="rgba(0,198,255,0.08)" strokeWidth="1" />

              {/* Active Nodes / Marker Nodes Pinpoints */}
              {filteredNodes.map((node) => {
                const { x, y } = getMapCoords(node.latitude, node.longitude);
                const isSelected = selectedNode?.id === node.id;
                
                // Color codes
                let pinColor = '#16A34A'; // Healthy Green
                if (node.status === 'perlu_pembinaan') pinColor = '#F59E0B'; // Guidance Yellow
                if (node.status === 'tidak_sehat') pinColor = '#DC2626'; // Danger Red

                return (
                  <g 
                    key={node.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedNode(node)}
                  >
                    {/* Glowing pulse ring if selected */}
                    {isSelected && (
                      <circle 
                        cx={x} 
                        cy={y} 
                        r="12" 
                        fill="none" 
                        stroke={pinColor} 
                        strokeWidth="1.5" 
                        className="animate-ping" 
                        style={{ transformOrigin: `${x}px ${y}px`, animationDuration: '2s' }}
                      />
                    )}
                    
                    {/* Outer border marker */}
                    <circle 
                      cx={x} 
                      cy={y} 
                      r={isSelected ? '6.5' : '4.5'} 
                      fill={pinColor} 
                      stroke="#fff" 
                      strokeWidth={isSelected ? '2' : '1.5'} 
                      className="transition-all duration-300"
                    />

                    {/* Interactive invisible touch targets */}
                    <circle cx={x} cy={y} r="15" fill="transparent" />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Color legends bottom bar */}
          <div className="p-4.5 border-t border-slate-900 bg-slate-950/80 backdrop-blur-md flex flex-wrap gap-4 text-[10px] font-mono text-white/60">
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>{isId ? 'SEHAT (LAIK)' : 'HEALTHY'}</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span>{isId ? 'PERLU PEMBINAAN' : 'GUIDANCE'}</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
              <span>{isId ? 'TIDAK LAYAK SEHAT' : 'UNHEALTHY'}</span>
            </div>
          </div>
        </div>

        {/* Selected Node Details Sidepanel (Right: 4/12 cols) */}
        <div className="lg:col-span-4 bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 rounded-3xl overflow-hidden flex flex-col justify-between text-left shadow-sm">
          {selectedNode ? (
            <div className="flex flex-col h-full justify-between">
              
              {/* Photo & title */}
              <div>
                <div className="relative h-32 w-full bg-slate-100 border-b border-slate-150">
                  <img 
                    src={selectedNode.photo} 
                    alt={selectedNode.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[9px] font-bold tracking-wider uppercase shadow-md ${
                    selectedNode.status === 'sehat' ? 'bg-emerald-600 text-white' : selectedNode.status === 'perlu_pembinaan' ? 'bg-amber-500 text-white' : 'bg-red-600 text-white'
                  }`}>
                    {selectedNode.status === 'sehat' ? (isId ? 'Sehat (Laik)' : 'Healthy') : selectedNode.status === 'perlu_pembinaan' ? (isId ? 'Pembinaan' : 'Guidance') : (isId ? 'Tidak Layak' : 'Danger')}
                  </span>
                </div>

                {/* Details list */}
                <div className="p-5.5 space-y-4">
                  <div className="text-left">
                    <h3 className="font-sans font-bold text-base text-slate-800 dark:text-white leading-tight">{selectedNode.name}</h3>
                    <p className="text-[10px] font-mono text-slate-400 mt-1 uppercase tracking-wide">
                      NIB: {selectedNode.businessLicense || 'NIB-91200XXXX'}
                    </p>
                  </div>

                  <hr className="border-slate-100 dark:border-slate-700" />

                  {/* Core details row */}
                  <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
                    <div className="flex items-start space-x-2.5">
                      <MapPin className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-slate-800 dark:text-slate-200">{selectedNode.address}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{selectedNode.district}, {selectedNode.village}</p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2.5">
                      <User className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      <p className="font-medium text-slate-800 dark:text-slate-200">
                        {isId ? 'Pemilik: ' : 'Owner: '}
                        <span className="font-bold">{selectedNode.ownerName}</span>
                      </p>
                    </div>

                    {selectedNode.lastScore && (
                      <div className="flex items-center space-x-2.5">
                        <Info className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <p className="font-medium text-slate-800 dark:text-slate-200">
                          {isId ? 'Skor Terakhir: ' : 'Last Index Score: '}
                          <span className={`font-bold ${selectedNode.lastScore >= 80 ? 'text-emerald-600' : 'text-amber-500'}`}>{selectedNode.lastScore}%</span>
                        </p>
                      </div>
                    )}

                    {selectedNode.lastInspectionDate && (
                      <div className="flex items-center space-x-2.5">
                        <Calendar className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <p className="font-medium text-slate-800 dark:text-slate-200">
                          {isId ? 'Tanggal Audit: ' : 'Inspection Date: '}
                          <span className="font-semibold text-slate-700 dark:text-slate-300">{selectedNode.lastInspectionDate}</span>
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Action trigger */}
              <div className="p-5.5 border-t border-slate-100 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/40 text-center">
                <button 
                  onClick={() => onSelectDepot(selectedNode)}
                  className="w-full bg-[#0A4DA2] hover:bg-[#1976D2] text-white py-2.5 rounded-xl text-xs font-bold tracking-wide shadow-md shadow-blue-900/10 hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                >
                  <span>{isId ? 'Buka Profil Depot Lengkap' : 'Open Complete Depot Profile'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center text-slate-400">
              <Compass className="w-12 h-12 text-slate-300 mb-2.5 animate-pulse" />
              <p className="text-xs font-bold">{isId ? 'Pilih Node Depot' : 'Select a Depot Node'}</p>
              <p className="text-[10px] text-slate-400 max-w-[180px] mt-1">
                {isId ? 'Ketuk salah satu penanda peta untuk melihat detail kelayakan.' : 'Click on any coordinates map pin to map profile summaries.'}
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
