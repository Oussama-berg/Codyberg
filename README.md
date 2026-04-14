

Asset analytics page:


import React from 'react';
import { motion } from 'motion/react';
import { Icon } from '../Icon';


interface AssetLocation {
 id: string;
 name: string;
 x: number;
 y: number;
 status: 'OK' | 'Warning' | 'Critical';
}


const MOCK_LOCATIONS: AssetLocation[] = [
 { id: 'RBC_01', name: 'RBC_01', x: 200, y: 150, status: 'OK' },
 { id: 'RBC_02', name: 'RBC_02', x: 450, y: 180, status: 'OK' },
 { id: 'RBC_03', name: 'RBC_03', x: 700, y: 120, status: 'Critical' },
 { id: 'NTG_01', name: 'NTG_01', x: 300, y: 300, status: 'OK' },
 { id: 'NTG_02', name: 'NTG_02', x: 600, y: 280, status: 'Warning' },
 { id: 'GEST_01', name: 'GEST_01', x: 150, y: 250, status: 'OK' },
];


interface AssetMapViewProps {
 selectedAssets: string[];
 onToggleAsset: (id: string) => void;
}


export const AssetMapView: React.FC<AssetMapViewProps> = ({ selectedAssets, onToggleAsset }) => {
 return (
   <div className="h-[400px] bg-[#151B2B]/40 backdrop-blur-md rounded-2xl border border-white/5 shadow-xl relative overflow-hidden group">
     {/* Schematic Background */}
     <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
       <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
         <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
       </pattern>
       <rect width="100%" height="100%" fill="url(#grid)" />
      
       {/* Schematic Tracks */}
       <path d="M 50 150 L 900 150" stroke="white" strokeWidth="2" strokeDasharray="10 5" />
       <path d="M 50 280 L 900 280" stroke="white" strokeWidth="2" strokeDasharray="10 5" />
       <path d="M 300 150 L 400 280" stroke="white" strokeWidth="1" strokeDasharray="5 5" />
       <path d="M 600 280 L 700 150" stroke="white" strokeWidth="1" strokeDasharray="5 5" />
     </svg>


     {/* Asset Markers */}
     <div className="absolute inset-0">
       {MOCK_LOCATIONS.map((asset) => {
         const isSelected = selectedAssets.includes(asset.id);
         const statusColor = asset.status === 'Critical' ? 'bg-red-500' : asset.status === 'Warning' ? 'bg-yellow-500' : 'bg-green-500';
        
         return (
           <motion.div
             key={asset.id}
             initial={{ scale: 0, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             whileHover={{ scale: 1.2, zIndex: 20 }}
             className="absolute cursor-pointer group/marker"
             style={{ left: `${(asset.x / 950) * 100}%`, top: `${(asset.y / 400) * 100}%` }}
             onClick={() => onToggleAsset(asset.id)}
           >
             <div className="relative">
               {/* Selection Ring */}
               {isSelected && (
                 <motion.div
                   layoutId={`selection-${asset.id}`}
                   className="absolute -inset-3 border-2 border-indigo-500 rounded-full animate-pulse"
                 />
               )}
              
               {/* Marker Dot */}
               <div className={`w-4 h-4 rounded-full ${statusColor} border-2 border-[#151B2B] shadow-lg relative z-10`} />
              
               {/* Label */}
               <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 group-hover/marker:opacity-100 transition-opacity pointer-events-none z-30">
                 <div className="bg-[#0B101B] border border-white/10 rounded-lg px-2 py-1 shadow-2xl whitespace-nowrap">
                   <span className="text-[10px] font-black text-white uppercase tracking-widest">{asset.name}</span>
                   <div className="text-[8px] font-bold text-white/40 uppercase tracking-tighter">{asset.status}</div>
                 </div>
               </div>


               {/* Pulse for Critical */}
               {asset.status === 'Critical' && (
                 <div className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-40" />
               )}
             </div>
           </motion.div>
         );
       })}
     </div>


     {/* Map Controls */}
     <div className="absolute bottom-4 right-4 flex flex-col gap-2">
       <button className="p-2 bg-[#0B101B]/80 border border-white/10 rounded-xl text-white/40 hover:text-white transition-colors">
         <Icon name="plus" className="w-3.5 h-3.5" />
       </button>
       <button className="p-2 bg-[#0B101B]/80 border border-white/10 rounded-xl text-white/40 hover:text-white transition-colors">
         <Icon name="minus" className="w-3.5 h-3.5" />
       </button>
       <button className="p-2 bg-[#0B101B]/80 border border-white/10 rounded-xl text-white/40 hover:text-white transition-colors">
         <Icon name="location-crosshairs" className="w-3.5 h-3.5" />
       </button>
     </div>


     {/* Legend */}
     <div className="absolute top-4 left-4 bg-[#0B101B]/60 backdrop-blur-md border border-white/10 rounded-xl p-3 flex flex-col gap-2">
       <div className="flex items-center gap-2">
         <div className="w-2 h-2 rounded-full bg-green-500" />
         <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">Nominal</span>
       </div>
       <div className="flex items-center gap-2">
         <div className="w-2 h-2 rounded-full bg-yellow-500" />
         <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">Warning</span>
       </div>
       <div className="flex items-center gap-2">
         <div className="w-2 h-2 rounded-full bg-red-500" />
         <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">Critical</span>
       </div>
     </div>
   </div>
 );
};







import React, { useState, useMemo } from 'react';
import { Icon } from '../Icon';
import { motion, AnimatePresence } from 'motion/react';


interface AssetRow {
 id: string;
 name: string;
 type: string;
 zone: string;
 status: 'OK' | 'Warning' | 'Critical';
 health: number;
 lastActivity: string;
 technicalInfo: string;
 rNumber: string;
 alarmCount: number;
}


const MOCK_ASSETS: AssetRow[] = [
 { id: 'RBC_01', name: 'RBC_01', type: 'Point Machine', zone: 'Zone A', status: 'OK', health: 98, lastActivity: '2 mins ago', technicalInfo: 'IP: 192.168.1.10', rNumber: 'R-10293', alarmCount: 0 },
 { id: 'RBC_02', name: 'RBC_02', type: 'Point Machine', zone: 'Zone A', status: 'OK', health: 95, lastActivity: '5 mins ago', technicalInfo: 'IP: 192.168.1.11', rNumber: 'R-10294', alarmCount: 0 },
 { id: 'RBC_03', name: 'RBC_03', type: 'Point Machine', zone: 'Zone B', status: 'Critical', health: 64, lastActivity: 'Now', technicalInfo: 'IP: 192.168.1.12', rNumber: 'R-10295', alarmCount: 3 },
 { id: 'NTG_01', name: 'NTG_01', type: 'Signal', zone: 'Zone B', status: 'OK', health: 99, lastActivity: '10 mins ago', technicalInfo: 'IP: 192.168.1.20', rNumber: 'R-20391', alarmCount: 0 },
 { id: 'NTG_02', name: 'NTG_02', type: 'Signal', zone: 'Zone C', status: 'Warning', health: 82, lastActivity: '1 hour ago', technicalInfo: 'IP: 192.168.1.21', rNumber: 'R-20392', alarmCount: 1 },
 { id: 'GEST_01', name: 'GEST_01', type: 'Track Circuit', zone: 'Zone C', status: 'OK', health: 91, lastActivity: '30 mins ago', technicalInfo: 'IP: 192.168.1.30', rNumber: 'R-30485', alarmCount: 0 },
 // Add more for virtualization simulation
 ...Array.from({ length: 20 }, (_, i) => ({
   id: `ASSET_${i + 10}`,
   name: `Asset ${i + 10}`,
   type: i % 3 === 0 ? 'Point Machine' : i % 3 === 1 ? 'Signal' : 'Track Circuit',
   zone: `Zone ${String.fromCharCode(65 + (i % 3))}`,
   status: i % 5 === 0 ? 'Warning' : 'OK',
   health: 85 + Math.floor(Math.random() * 15),
   lastActivity: `${i + 5} mins ago`,
   technicalInfo: `IP: 192.168.1.${i + 40}`,
   rNumber: `R-${40000 + i}`,
   alarmCount: i % 7 === 0 ? 2 : 0
 })) as AssetRow[]
];


interface AssetTableAnalyticsProps {
 selectedAssets: string[];
 onToggleAsset: (id: string) => void;
 onSelectAll: (ids: string[]) => void;
 comparisonMode: 'single' | 'multi';
 onAnalyticsClick?: (id: string) => void;
 onOverviewClick?: (id: string) => void;
 onLocateOnMap?: (id: string) => void;
}


export const AssetTableAnalytics: React.FC<AssetTableAnalyticsProps> = ({
 selectedAssets,
 onToggleAsset,
 onSelectAll,
 comparisonMode,
 onAnalyticsClick,
 onOverviewClick,
 onLocateOnMap
}) => {
 const [search, setSearch] = useState('');
 const [sortConfig, setSortConfig] = useState<{ key: keyof AssetRow; direction: 'asc' | 'desc' } | null>(null);
 const [openMenuId, setOpenMenuId] = useState<string | null>(null);


 const filteredAssets = useMemo(() => {
   let result = MOCK_ASSETS.filter(a =>
     a.name.toLowerCase().includes(search.toLowerCase()) ||
     a.id.toLowerCase().includes(search.toLowerCase()) ||
     a.type.toLowerCase().includes(search.toLowerCase())
   );


   if (sortConfig) {
     result.sort((a, b) => {
       if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
       if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
       return 0;
     });
   }
   return result;
 }, [search, sortConfig]);


 const handleSort = (key: keyof AssetRow) => {
   setSortConfig(prev => ({
     key,
     direction: prev?.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
   }));
 };


 const isAllSelected = filteredAssets.length > 0 && filteredAssets.every(a => selectedAssets.includes(a.id));


 return (
   <div className="flex flex-col h-full bg-[#151B2B]/40 backdrop-blur-md rounded-2xl border border-white/5 shadow-xl overflow-hidden">
     {/* Table Header / Search */}
     <div className="p-4 border-b border-white/5 flex items-center justify-between bg-[#0B101B]/30">
       <div className="relative w-72">
         <Icon name="magnifying-glass" className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/20" />
         <input
           type="text"
           placeholder="Search assets by ID, name or type..."
           value={search}
           onChange={(e) => setSearch(e.target.value)}
           className="w-full bg-[#0B101B] border border-white/5 rounded-xl pl-9 pr-4 py-2 text-[11px] font-black text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
         />
       </div>
       <div className="flex items-center gap-3">
         <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">
           {selectedAssets.length} Selected
         </span>
         <button
           onClick={() => onSelectAll(isAllSelected ? [] : filteredAssets.map(a => a.id))}
           className="text-[10px] font-black text-indigo-400 hover:text-indigo-300 transition-colors uppercase tracking-widest"
         >
           {isAllSelected ? 'Deselect All' : 'Select All Filtered'}
         </button>
       </div>
     </div>


     {/* Table Content */}
     <div className="flex-1 overflow-y-auto custom-scrollbar">
       <table className="w-full text-left border-collapse">
         <thead className="sticky top-0 bg-[#151B2B] z-10">
           <tr className="border-b border-white/5">
             <th className="px-6 py-3 w-12">
               <div
                 className={`w-4 h-4 rounded border flex items-center justify-center cursor-pointer transition-all ${isAllSelected ? 'bg-indigo-600 border-indigo-600' : 'border-white/20 hover:border-white/40'}`}
                 onClick={() => onSelectAll(isAllSelected ? [] : filteredAssets.map(a => a.id))}
               >
                 {isAllSelected && <Icon name="check" className="w-2.5 h-2.5 text-white" />}
               </div>
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('id')}>
               Asset ID / Name {sortConfig?.key === 'id' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('type')}>
               Type {sortConfig?.key === 'type' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('zone')}>
               Zone / Location
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('rNumber')}>
               R Number
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('status')}>
               Status
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('alarmCount')}>
               Alarms
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('health')}>
               Health Indicator
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest">
               Last Activity
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest">
               Technical Info
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest text-right">
               Actions
             </th>
           </tr>
         </thead>
         <tbody className="text-[11px] font-bold">
           {filteredAssets.map((asset) => {
             const isSelected = selectedAssets.includes(asset.id);
             const isGreyedOut = comparisonMode === 'single' && selectedAssets.length > 0 && !isSelected;
            
             return (
               <tr
                 key={asset.id}
                 className={`border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group ${isSelected ? 'bg-indigo-500/5' : ''} ${isGreyedOut ? 'opacity-30 grayscale-[0.5]' : ''}`}
                 onClick={() => onToggleAsset(asset.id)}
               >
                 <td className="px-6 py-3">
                   <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${isSelected ? 'bg-indigo-600 border-indigo-600' : 'border-white/20 group-hover:border-white/40'}`}>
                     {isSelected && <Icon name="check" className="w-2.5 h-2.5 text-white" />}
                   </div>
                 </td>
                 <td className="px-6 py-3">
                   <div className="flex flex-col">
                     <span className="text-white">{asset.name}</span>
                     <span className="text-[9px] text-white/20 uppercase tracking-widest">{asset.id}</span>
                   </div>
                 </td>
                 <td className="px-6 py-3 text-white/60">{asset.type}</td>
                 <td className="px-6 py-3 text-white/60">{asset.zone}</td>
                 <td className="px-6 py-3 text-white/40 font-mono text-[10px]">{asset.rNumber}</td>
                 <td className="px-6 py-3">
                   <div className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest inline-block border ${
                     asset.status === 'Critical' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                     asset.status === 'Warning' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                     'bg-green-500/20 text-green-400 border-green-500/30'
                   }`}>
                     {asset.status}
                   </div>
                 </td>
                 <td className="px-6 py-3">
                   {asset.alarmCount > 0 ? (
                     <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[8px] font-black uppercase tracking-widest">
                       <Icon name="bell" className="w-2.5 h-2.5" />
                       {asset.alarmCount}
                     </div>
                   ) : (
                     <span className="text-[10px] text-white/10 font-black uppercase tracking-widest">None</span>
                   )}
                 </td>
                 <td className="px-6 py-3">
                   <div className="flex items-center gap-3">
                     <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                       <div
                         className={`h-full rounded-full ${asset.health < 70 ? 'bg-red-500' : asset.health < 90 ? 'bg-yellow-500' : 'bg-green-500'}`}
                         style={{ width: `${asset.health}%` }}
                       />
                     </div>
                     <span className="text-[10px] text-white/40">{asset.health}%</span>
                   </div>
                 </td>
                 <td className="px-6 py-3 text-white/40">{asset.lastActivity}</td>
                 <td className="px-6 py-3 text-white/20 font-mono text-[9px]">{asset.technicalInfo}</td>
                 <td className="px-6 py-3 text-right relative">
                   <button
                     onClick={(e) => {
                       e.stopPropagation();
                       setOpenMenuId(openMenuId === asset.id ? null : asset.id);
                     }}
                     className="p-2 hover:bg-white/10 rounded-lg text-white/20 hover:text-white transition-colors relative z-20"
                   >
                     <Icon name="ellipsis-vertical" className="w-3.5 h-3.5" />
                   </button>


                   <AnimatePresence>
                     {openMenuId === asset.id && (
                       <>
                         <div
                           className="fixed inset-0 z-30"
                           onClick={(e) => {
                             e.stopPropagation();
                             setOpenMenuId(null);
                           }}
                         />
                         <motion.div
                           initial={{ opacity: 0, scale: 0.95, y: -10 }}
                           animate={{ opacity: 1, scale: 1, y: 0 }}
                           exit={{ opacity: 0, scale: 0.95, y: -10 }}
                           className="absolute right-6 top-full mt-2 w-48 bg-[#0B101B] border border-white/10 rounded-2xl shadow-2xl z-40 overflow-hidden"
                           onClick={(e) => e.stopPropagation()}
                         >
                           <div className="p-2 space-y-1">
                             <button
                               onClick={() => {
                                 onAnalyticsClick?.(asset.id);
                                 setOpenMenuId(null);
                               }}
                               className="w-full flex items-center gap-3 px-3 py-2 hover:bg-white/5 rounded-xl text-[10px] font-black text-white/60 hover:text-white transition-colors uppercase tracking-widest"
                             >
                               <Icon name="chart-line" className="w-3.5 h-3.5 text-indigo-400" />
                               View Analytics
                             </button>
                             <button
                               onClick={() => {
                                 onOverviewClick?.(asset.id);
                                 setOpenMenuId(null);
                               }}
                               className="w-full flex items-center gap-3 px-3 py-2 hover:bg-white/5 rounded-xl text-[10px] font-black text-white/60 hover:text-white transition-colors uppercase tracking-widest"
                             >
                               <Icon name="grid-2" className="w-3.5 h-3.5 text-indigo-400" />
                               View Overview
                             </button>
                             <button
                               onClick={() => {
                                 onLocateOnMap?.(asset.id);
                                 setOpenMenuId(null);
                               }}
                               className="w-full flex items-center gap-3 px-3 py-2 hover:bg-white/5 rounded-xl text-[10px] font-black text-white/60 hover:text-white transition-colors uppercase tracking-widest"
                             >
                               <Icon name="location-dot" className="w-3.5 h-3.5 text-indigo-400" />
                               Locate on Map
                             </button>
                             <div className="h-px bg-white/5 my-1" />
                             <button
                               className="w-full flex items-center gap-3 px-3 py-2 hover:bg-white/5 rounded-xl text-[10px] font-black text-white/60 hover:text-white transition-colors uppercase tracking-widest"
                             >
                               <Icon name="file-csv" className="w-3.5 h-3.5 text-white/20" />
                               Export Data
                             </button>
                             <button
                               className="w-full flex items-center gap-3 px-3 py-2 hover:bg-red-500/10 rounded-xl text-[10px] font-black text-red-400/60 hover:text-red-400 transition-colors uppercase tracking-widest"
                             >
                               <Icon name="bell-slash" className="w-3.5 h-3.5" />
                               Silence Alarms
                             </button>
                           </div>
                         </motion.div>
                       </>
                     )}
                   </AnimatePresence>
                 </td>
               </tr>
             );
           })}
         </tbody>
       </table>
     </div>
   </div>
 );
};




import React from 'react';
import { Icon } from '../Icon';


interface FilterContextBarProps {
 assetType: string;
 setAssetType: (type: string) => void;
 timeRange: string;
 setTimeRange: (range: string) => void;
 comparisonMode: 'single' | 'multi';
 setComparisonMode: (mode: 'single' | 'multi') => void;
}


export const FilterContextBar: React.FC<FilterContextBarProps> = ({
 assetType,
 setAssetType,
 timeRange,
 setTimeRange,
 comparisonMode,
 setComparisonMode
}) => {
 const [showAdvancedFilters, setShowAdvancedFilters] = React.useState(false);
 const [filters, setFilters] = React.useState({
   severity: ['Critical', 'Warning'],
   zone: 'All',
   healthRange: [0, 100]
 });


 return (
   <div className="relative">
     <div className="flex items-center justify-between bg-[#151B2B]/60 backdrop-blur-2xl p-4 rounded-2xl border border-white/5 shadow-2xl">
       <div className="flex items-center gap-12">
         {/* ... existing selectors ... */}
         <div className="flex flex-col">
           <label className="text-[9px] font-black uppercase tracking-widest text-white/30 mb-1.5">Asset Type</label>
           <div className="relative">
             <select
               value={assetType}
               onChange={(e) => setAssetType(e.target.value)}
               className="bg-transparent text-sm font-bold focus:outline-none cursor-pointer appearance-none pr-6 text-white/90 hover:text-white transition-colors"
             >
               <option value="All" className="bg-[#151B2B]">All Types</option>
               <option value="Point Machine" className="bg-[#151B2B]">Point Machine</option>
               <option value="Signal" className="bg-[#151B2B]">Signal</option>
               <option value="Track Circuit" className="bg-[#151B2B]">Track Circuit</option>
             </select>
             <Icon name="chevron-down" className="w-2.5 h-2.5 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-white/40" />
           </div>
         </div>


         <div className="flex flex-col">
           <label className="text-[9px] font-black uppercase tracking-widest text-white/30 mb-1.5">Time Range</label>
           <div className="relative">
             <select
               value={timeRange}
               onChange={(e) => setTimeRange(e.target.value)}
               className="bg-transparent text-sm font-bold focus:outline-none cursor-pointer appearance-none pr-6 text-white/90 hover:text-white transition-colors"
             >
               <option value="Last 24h" className="bg-[#151B2B]">Last 24h</option>
               <option value="Last 7d" className="bg-[#151B2B]">Last 7d</option>
               <option value="Last 30d" className="bg-[#151B2B]">Last 30d</option>
               <option value="Custom range" className="bg-[#151B2B]">Custom range</option>
             </select>
             <Icon name="chevron-down" className="w-2.5 h-2.5 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-white/40" />
           </div>
         </div>


         <div className="flex flex-col">
           <label className="text-[9px] font-black uppercase tracking-widest text-white/30 mb-1.5">Comparison Mode</label>
           <div className="flex p-1 bg-[#0B101B]/40 rounded-xl border border-white/5 shadow-inner">
             <button
               onClick={() => setComparisonMode('single')}
               className={`px-4 py-1.5 text-[10px] font-black rounded-lg transition-all duration-300 ${comparisonMode === 'single' ? 'bg-indigo-600 text-white shadow-lg' : 'text-white/30 hover:text-white/60'}`}
             >
               Single Asset
             </button>
             <button
               onClick={() => setComparisonMode('multi')}
               className={`px-4 py-1.5 text-[10px] font-black rounded-lg transition-all duration-300 ${comparisonMode === 'multi' ? 'bg-indigo-600 text-white shadow-lg' : 'text-white/30 hover:text-white/60'}`}
             >
               Multi-Asset
             </button>
           </div>
         </div>
       </div>


       <div className="flex items-center gap-4">
         <button
           onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
           className={`flex items-center gap-2 px-4 py-2 text-[10px] font-black rounded-xl transition-all border uppercase tracking-widest ${
             showAdvancedFilters
               ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/20'
               : 'bg-white/5 border-white/5 text-white/60 hover:bg-white/10 hover:text-white'
           }`}
         >
           <Icon name="filter" className="w-3.5 h-3.5" />
           Advanced Filters
         </button>
         <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-black rounded-xl transition-all shadow-lg shadow-indigo-600/20 uppercase tracking-widest">
           <Icon name="file-export" className="w-3.5 h-3.5" />
           Export
         </button>
       </div>
     </div>


     {/* Advanced Filters Dropdown */}
     {showAdvancedFilters && (
       <div className="absolute top-full right-0 mt-3 w-80 bg-[#151B2B]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-6 z-50 animate-in fade-in slide-in-from-top-2 duration-300">
         <div className="flex items-center justify-between mb-6">
           <h4 className="text-[11px] font-black text-white uppercase tracking-widest">Advanced Filters</h4>
           <button
             onClick={() => setShowAdvancedFilters(false)}
             className="text-white/20 hover:text-white transition-colors"
           >
             <Icon name="xmark" className="w-4 h-4" />
           </button>
         </div>


         <div className="space-y-6">
           <div className="space-y-3">
             <label className="text-[9px] font-black text-white/30 uppercase tracking-widest">Severity Levels</label>
             <div className="flex flex-wrap gap-2">
               {['Critical', 'Warning', 'OK'].map(level => (
                 <button
                   key={level}
                   onClick={() => {
                     setFilters(prev => ({
                       ...prev,
                       severity: prev.severity.includes(level)
                         ? prev.severity.filter(l => l !== level)
                         : [...prev.severity, level]
                     }));
                   }}
                   className={`px-3 py-1.5 rounded-lg text-[10px] font-black border transition-all ${
                     filters.severity.includes(level)
                       ? 'bg-indigo-600/20 border-indigo-500/50 text-indigo-400'
                       : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'
                   }`}
                 >
                   {level}
                 </button>
               ))}
             </div>
           </div>


           <div className="space-y-3">
             <label className="text-[9px] font-black text-white/30 uppercase tracking-widest">Zone / Location</label>
             <select
               value={filters.zone}
               onChange={(e) => setFilters(prev => ({ ...prev, zone: e.target.value }))}
               className="w-full bg-[#0B101B] border border-white/5 rounded-xl px-4 py-2.5 text-[11px] font-black text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
             >
               <option value="All">All Zones</option>
               <option value="Zone A">Zone A</option>
               <option value="Zone B">Zone B</option>
               <option value="Zone C">Zone C</option>
             </select>
           </div>


           <div className="space-y-3">
             <div className="flex items-center justify-between">
               <label className="text-[9px] font-black text-white/30 uppercase tracking-widest">Health Range</label>
               <span className="text-[10px] font-black text-indigo-400">{filters.healthRange[0]}% - {filters.healthRange[1]}%</span>
             </div>
             <input
               type="range"
               min="0"
               max="100"
               value={filters.healthRange[1]}
               onChange={(e) => setFilters(prev => ({ ...prev, healthRange: [prev.healthRange[0], parseInt(e.target.value)] }))}
               className="w-full h-1.5 bg-[#0B101B] rounded-full appearance-none cursor-pointer accent-indigo-500"
             />
           </div>


           <div className="flex gap-3 pt-2">
             <button
               onClick={() => setFilters({ severity: ['Critical', 'Warning'], zone: 'All', healthRange: [0, 100] })}
               className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white/40 hover:text-white text-[10px] font-black rounded-xl transition-all uppercase tracking-widest"
             >
               Reset
             </button>
             <button
               onClick={() => setShowAdvancedFilters(false)}
               className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-black rounded-xl transition-all shadow-lg shadow-indigo-600/20 uppercase tracking-widest"
             >
               Apply
             </button>
           </div>
         </div>
       </div>
     )}
   </div>
 );
};








import React from 'react';
import { Icon } from '../Icon';


interface KPICardProps {
 id: string;
 label: string;
 value: string | number;
 description: string;
 status?: 'positive' | 'warning' | 'critical' | 'neutral';
}


const KPICard: React.FC<KPICardProps> = ({ label, value, description, status = 'neutral' }) => {
 const statusColors = {
   positive: 'text-green-500 bg-green-500/10 border-green-500/20',
   warning: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20',
   critical: 'text-red-500 bg-red-500/10 border-red-500/20',
   neutral: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
 };


 return (
   <div className="flex-1 bg-[#151B2B]/60 backdrop-blur-md border border-white/5 rounded-2xl p-4 flex flex-col gap-1 shadow-xl hover:bg-white/5 transition-all cursor-default group">
     <div className="flex items-center justify-between mb-1">
       <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] group-hover:text-white/50 transition-colors">{label}</span>
       <div className={`w-2 h-2 rounded-full animate-pulse ${status === 'positive' ? 'bg-green-500' : status === 'warning' ? 'bg-yellow-500' : status === 'critical' ? 'bg-red-500' : 'bg-indigo-500'}`} />
     </div>
     <div className="flex items-baseline gap-2">
       <span className={`text-2xl font-black tracking-tighter ${status === 'critical' ? 'text-red-500' : status === 'warning' ? 'text-yellow-500' : 'text-white'}`}>
         {value}
       </span>
     </div>
     <p className="text-[9px] text-white/20 font-bold uppercase tracking-widest mt-1">{description}</p>
   </div>
 );
};


export const GlobalKPIHeader: React.FC = () => {
 return (
   <div className="flex gap-4 w-full">
     <KPICard
       id="total_assets"
       label="Total Assets"
       value={124}
       description="Fleet Scope"
     />
     <KPICard
       id="operational"
       label="Operational"
       value={112}
       description="Healthy Status"
       status="positive"
     />
     <KPICard
       id="warning"
       label="Warning"
       value={8}
       description="Attention Required"
       status="warning"
     />
     <KPICard
       id="critical"
       label="Critical"
       value={4}
       description="Immediate Action"
       status="critical"
     />
     <KPICard
       id="active_alerts"
       label="Active Alerts"
       value={24}
       description="Current Scope"
       status="critical"
     />
   </div>
 );
};







import React, { useState, useMemo } from 'react';
import {
 LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
 Legend, AreaChart, Area, BarChart, Bar
} from 'recharts';
import { Icon } from '../Icon';
import { MOCK_ANALYTICS_DATA } from '../../data/analyticsData';


const MOCK_TREND_DATA = [
 { date: '2026-03-01', RBC_01: 98, RBC_03: 70, NTG_01: 95, duration: 4.2, drift: 0.1 },
 { date: '2026-03-05', RBC_01: 97, RBC_03: 68, NTG_01: 94, duration: 4.3, drift: 0.2 },
 { date: '2026-03-10', RBC_01: 95, RBC_03: 65, NTG_01: 92, duration: 4.5, drift: 0.4 },
 { date: '2026-03-15', RBC_01: 92, RBC_03: 62, NTG_01: 90, duration: 4.8, drift: 0.8 },
 { date: '2026-03-20', RBC_01: 88, RBC_03: 58, NTG_01: 88, duration: 5.2, drift: 1.5 },
 { date: '2026-03-25', RBC_01: 85, RBC_03: 55, NTG_01: 85, duration: 5.5, drift: 2.1 },
 { date: '2026-03-30', RBC_01: 82, RBC_03: 52, NTG_01: 82, duration: 5.8, drift: 2.8 },
];


interface MacroStatisticsWidgetProps {
 selectedAssets: string[];
}


export const MacroStatisticsWidget: React.FC<MacroStatisticsWidgetProps> = ({ selectedAssets }) => {
 const [activeMetric, setActiveMetric] = useState<'health' | 'duration' | 'drift'>('health');
  const metrics = [
   { id: 'health', label: 'Health Evolution', icon: 'heart-pulse', color: 'text-green-400' },
   { id: 'duration', label: 'Movement Duration', icon: 'clock', color: 'text-blue-400' },
   { id: 'drift', label: 'Performance Drift', icon: 'chart-line', color: 'text-red-400' },
 ];


 const stats = useMemo(() => {
   return [
     { label: 'Mean Value', value: '89.4%', trend: 'down', trendValue: '2.1%' },
     { label: 'Standard Dev.', value: '4.2', trend: 'up', trendValue: '0.5' },
     { label: 'MTBF (Avg)', value: '1.2k h', trend: 'stable', trendValue: '0%' },
     { label: 'Anomalies', value: '3', trend: 'up', trendValue: '+1' },
   ];
 }, [activeMetric, selectedAssets]);


 return (
   <div className="flex bg-[#151B2B]/40 backdrop-blur-md rounded-2xl border border-white/5 shadow-xl overflow-hidden min-h-[450px]">
     {/* Left Panel: Metric Selection */}
     <div className="w-64 border-r border-white/5 flex flex-col bg-[#0B101B]/20">
       <div className="p-4 border-b border-white/5 flex items-center justify-between">
         <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Analysis Metrics</span>
         <Icon name="sliders" className="w-3 h-3 text-white/20" />
       </div>
       <div className="p-3 space-y-2">
         {metrics.map(metric => (
           <button
             key={metric.id}
             onClick={() => setActiveMetric(metric.id as any)}
             className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all ${
               activeMetric === metric.id
                 ? 'bg-indigo-600/10 border-indigo-500/30 text-white shadow-lg'
                 : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'
             }`}
           >
             <Icon name={metric.icon as any} className={`w-4 h-4 ${activeMetric === metric.id ? metric.color : 'text-white/20'}`} />
             <span className="text-[10px] font-black uppercase tracking-wider">{metric.label}</span>
           </button>
         ))}
       </div>
      
       <div className="mt-auto p-4 border-t border-white/5">
         <div className="p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10 space-y-2">
           <div className="flex items-center gap-2">
             <Icon name="circle-info" className="w-3 h-3 text-indigo-400" />
             <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">Trend Logic</span>
           </div>
           <p className="text-[9px] font-bold text-white/40 leading-relaxed">
             Macro-statistics are calculated post-movement using CBM reconstruction error and historical baselines.
           </p>
         </div>
       </div>
     </div>


     {/* Center Panel: Visualization */}
     <div className="flex-1 flex flex-col min-w-0">
       <div className="p-4 border-b border-white/5 flex items-center justify-between bg-[#0B101B]/30">
         <div className="flex items-center gap-3">
           <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
           <span className="text-[10px] font-black text-white uppercase tracking-widest">
             {metrics.find(m => m.id === activeMetric)?.label} • Fleet Comparison
           </span>
         </div>
         <div className="flex items-center gap-2">
           <button className="p-2 hover:bg-white/5 rounded-lg text-white/20 hover:text-white transition-colors">
             <Icon name="download" className="w-3.5 h-3.5" />
           </button>
           <button className="p-2 hover:bg-white/5 rounded-lg text-white/20 hover:text-white transition-colors">
             <Icon name="expand" className="w-3.5 h-3.5" />
           </button>
         </div>
       </div>


       <div className="flex-1 p-6 relative">
         <ResponsiveContainer width="100%" height="100%">
           {activeMetric === 'health' ? (
             <LineChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 domain={[0, 100]}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Legend
                 verticalAlign="top"
                 align="right"
                 iconType="circle"
                 wrapperStyle={{ fontSize: '9px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', paddingBottom: '20px' }}
               />
               {selectedAssets.map((assetId, idx) => (
                 <Line
                   key={assetId}
                   type="monotone"
                   dataKey={assetId}
                   name={assetId.replace('_', ' ')}
                   stroke={['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][idx % 5]}
                   strokeWidth={3}
                   dot={{ r: 4, strokeWidth: 2, stroke: '#151B2B', fill: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][idx % 5] }}
                   activeDot={{ r: 6, strokeWidth: 0 }}
                 />
               ))}
             </LineChart>
           ) : activeMetric === 'duration' ? (
             <BarChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Bar dataKey="duration" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={20} />
             </BarChart>
           ) : (
             <LineChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Line type="monotone" dataKey="drift" stroke="#ef4444" strokeWidth={3} dot={{ fill: '#ef4444', strokeWidth: 2, r: 4, stroke: '#151B2B' }} />
             </LineChart>
           )}
         </ResponsiveContainer>
       </div>
     </div>


     {/* Right Panel: Insights & Stats */}
     <div className="w-64 border-l border-white/5 flex flex-col bg-[#0B101B]/20">
       <div className="p-4 border-b border-white/5 flex items-center justify-between">
         <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Statistical Insights</span>
         <Icon name="calculator" className="w-3 h-3 text-white/20" />
       </div>
       <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
         {stats.map((stat, idx) => (
           <div key={idx} className="bg-white/5 border border-white/5 rounded-2xl p-4 space-y-1.5 hover:bg-white/10 transition-all cursor-default group">
             <span className="text-[9px] font-black text-white/30 uppercase tracking-widest group-hover:text-white/50 transition-colors">{stat.label}</span>
             <div className="flex items-end justify-between">
               <span className="text-xl font-black text-white tracking-tight">{stat.value}</span>
               <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[8px] font-black uppercase ${
                 stat.trend === 'up' ? 'bg-green-500/20 text-green-400' :
                 stat.trend === 'down' ? 'bg-red-500/20 text-red-400' :
                 'bg-white/10 text-white/40'
               }`}>
                 <Icon name={stat.trend === 'up' ? 'arrow-up' : stat.trend === 'down' ? 'arrow-down' : 'minus'} className="w-2 h-2" />
                 {stat.trendValue}
               </div>
             </div>
           </div>
         ))}


         <div className="pt-4 space-y-3">
           <h4 className="text-[9px] font-black text-white/20 uppercase tracking-widest">Detected Anomalies</h4>
           <div className="space-y-2">
             <div className="flex items-center gap-3 p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
               <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
               <div className="flex flex-col">
                 <span className="text-[10px] font-black text-white/80">Drift Anomaly</span>
                 <span className="text-[8px] font-bold text-white/30 uppercase">Mar 24, 2026</span>
               </div>
             </div>
           </div>
         </div>
       </div>
     </div>
   </div>
 );
};








import React, { useState, useMemo } from 'react';
import {
 LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
 Legend, AreaChart, Area, BarChart, Bar
} from 'recharts';
import { Icon } from '../Icon';
import { MOCK_ANALYTICS_DATA } from '../../data/analyticsData';


const MOCK_TREND_DATA = [
 { date: '2026-03-01', RBC_01: 98, RBC_03: 70, NTG_01: 95, duration: 4.2, drift: 0.1 },
 { date: '2026-03-05', RBC_01: 97, RBC_03: 68, NTG_01: 94, duration: 4.3, drift: 0.2 },
 { date: '2026-03-10', RBC_01: 95, RBC_03: 65, NTG_01: 92, duration: 4.5, drift: 0.4 },
 { date: '2026-03-15', RBC_01: 92, RBC_03: 62, NTG_01: 90, duration: 4.8, drift: 0.8 },
 { date: '2026-03-20', RBC_01: 88, RBC_03: 58, NTG_01: 88, duration: 5.2, drift: 1.5 },
 { date: '2026-03-25', RBC_01: 85, RBC_03: 55, NTG_01: 85, duration: 5.5, drift: 2.1 },
 { date: '2026-03-30', RBC_01: 82, RBC_03: 52, NTG_01: 82, duration: 5.8, drift: 2.8 },
];


interface MacroStatisticsWidgetProps {
 selectedAssets: string[];
}


export const MacroStatisticsWidget: React.FC<MacroStatisticsWidgetProps> = ({ selectedAssets }) => {
 const [activeMetric, setActiveMetric] = useState<'health' | 'duration' | 'drift'>('health');
  const metrics = [
   { id: 'health', label: 'Health Evolution', icon: 'heart-pulse', color: 'text-green-400' },
   { id: 'duration', label: 'Movement Duration', icon: 'clock', color: 'text-blue-400' },
   { id: 'drift', label: 'Performance Drift', icon: 'chart-line', color: 'text-red-400' },
 ];


 const stats = useMemo(() => {
   return [
     { label: 'Mean Value', value: '89.4%', trend: 'down', trendValue: '2.1%' },
     { label: 'Standard Dev.', value: '4.2', trend: 'up', trendValue: '0.5' },
     { label: 'MTBF (Avg)', value: '1.2k h', trend: 'stable', trendValue: '0%' },
     { label: 'Anomalies', value: '3', trend: 'up', trendValue: '+1' },
   ];
 }, [activeMetric, selectedAssets]);


 return (
   <div className="flex bg-[#151B2B]/40 backdrop-blur-md rounded-2xl border border-white/5 shadow-xl overflow-hidden min-h-[450px]">
     {/* Left Panel: Metric Selection */}
     <div className="w-64 border-r border-white/5 flex flex-col bg-[#0B101B]/20">
       <div className="p-4 border-b border-white/5 flex items-center justify-between">
         <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Analysis Metrics</span>
         <Icon name="sliders" className="w-3 h-3 text-white/20" />
       </div>
       <div className="p-3 space-y-2">
         {metrics.map(metric => (
           <button
             key={metric.id}
             onClick={() => setActiveMetric(metric.id as any)}
             className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all ${
               activeMetric === metric.id
                 ? 'bg-indigo-600/10 border-indigo-500/30 text-white shadow-lg'
                 : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'
             }`}
           >
             <Icon name={metric.icon as any} className={`w-4 h-4 ${activeMetric === metric.id ? metric.color : 'text-white/20'}`} />
             <span className="text-[10px] font-black uppercase tracking-wider">{metric.label}</span>
           </button>
         ))}
       </div>
      
       <div className="mt-auto p-4 border-t border-white/5">
         <div className="p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10 space-y-2">
           <div className="flex items-center gap-2">
             <Icon name="circle-info" className="w-3 h-3 text-indigo-400" />
             <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">Trend Logic</span>
           </div>
           <p className="text-[9px] font-bold text-white/40 leading-relaxed">
             Macro-statistics are calculated post-movement using CBM reconstruction error and historical baselines.
           </p>
         </div>
       </div>
     </div>


     {/* Center Panel: Visualization */}
     <div className="flex-1 flex flex-col min-w-0">
       <div className="p-4 border-b border-white/5 flex items-center justify-between bg-[#0B101B]/30">
         <div className="flex items-center gap-3">
           <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
           <span className="text-[10px] font-black text-white uppercase tracking-widest">
             {metrics.find(m => m.id === activeMetric)?.label} • Fleet Comparison
           </span>
         </div>
         <div className="flex items-center gap-2">
           <button className="p-2 hover:bg-white/5 rounded-lg text-white/20 hover:text-white transition-colors">
             <Icon name="download" className="w-3.5 h-3.5" />
           </button>
           <button className="p-2 hover:bg-white/5 rounded-lg text-white/20 hover:text-white transition-colors">
             <Icon name="expand" className="w-3.5 h-3.5" />
           </button>
         </div>
       </div>


       <div className="flex-1 p-6 relative">
         <ResponsiveContainer width="100%" height="100%">
           {activeMetric === 'health' ? (
             <LineChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 domain={[0, 100]}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Legend
                 verticalAlign="top"
                 align="right"
                 iconType="circle"
                 wrapperStyle={{ fontSize: '9px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', paddingBottom: '20px' }}
               />
               {selectedAssets.map((assetId, idx) => (
                 <Line
                   key={assetId}
                   type="monotone"
                   dataKey={assetId}
                   name={assetId.replace('_', ' ')}
                   stroke={['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][idx % 5]}
                   strokeWidth={3}
                   dot={{ r: 4, strokeWidth: 2, stroke: '#151B2B', fill: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][idx % 5] }}
                   activeDot={{ r: 6, strokeWidth: 0 }}
                 />
               ))}
             </LineChart>
           ) : activeMetric === 'duration' ? (
             <BarChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Bar dataKey="duration" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={20} />
             </BarChart>
           ) : (
             <LineChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Line type="monotone" dataKey="drift" stroke="#ef4444" strokeWidth={3} dot={{ fill: '#ef4444', strokeWidth: 2, r: 4, stroke: '#151B2B' }} />
             </LineChart>
           )}
         </ResponsiveContainer>
       </div>
     </div>


     {/* Right Panel: Insights & Stats */}
     <div className="w-64 border-l border-white/5 flex flex-col bg-[#0B101B]/20">
       <div className="p-4 border-b border-white/5 flex items-center justify-between">
         <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Statistical Insights</span>
         <Icon name="calculator" className="w-3 h-3 text-white/20" />
       </div>
       <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
         {stats.map((stat, idx) => (
           <div key={idx} className="bg-white/5 border border-white/5 rounded-2xl p-4 space-y-1.5 hover:bg-white/10 transition-all cursor-default group">
             <span className="text-[9px] font-black text-white/30 uppercase tracking-widest group-hover:text-white/50 transition-colors">{stat.label}</span>
             <div className="flex items-end justify-between">
               <span className="text-xl font-black text-white tracking-tight">{stat.value}</span>
               <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[8px] font-black uppercase ${
                 stat.trend === 'up' ? 'bg-green-500/20 text-green-400' :
                 stat.trend === 'down' ? 'bg-red-500/20 text-red-400' :
                 'bg-white/10 text-white/40'
               }`}>
                 <Icon name={stat.trend === 'up' ? 'arrow-up' : stat.trend === 'down' ? 'arrow-down' : 'minus'} className="w-2 h-2" />
                 {stat.trendValue}
               </div>
             </div>
           </div>
         ))}


         <div className="pt-4 space-y-3">
           <h4 className="text-[9px] font-black text-white/20 uppercase tracking-widest">Detected Anomalies</h4>
           <div className="space-y-2">
             <div className="flex items-center gap-3 p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
               <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
               <div className="flex flex-col">
                 <span className="text-[10px] font-black text-white/80">Drift Anomaly</span>
                 <span className="text-[8px] font-bold text-white/30 uppercase">Mar 24, 2026</span>
               </div>
             </div>
           </div>
         </div>
       </div>
     </div>
   </div>
 );
};






import React, { useState, useMemo } from 'react';
import {
 LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
 Legend, AreaChart, Area, BarChart, Bar
} from 'recharts';
import { Icon } from '../Icon';
import { MOCK_ANALYTICS_DATA } from '../../data/analyticsData';


const MOCK_TREND_DATA = [
 { date: '2026-03-01', RBC_01: 98, RBC_03: 70, NTG_01: 95, duration: 4.2, drift: 0.1 },
 { date: '2026-03-05', RBC_01: 97, RBC_03: 68, NTG_01: 94, duration: 4.3, drift: 0.2 },
 { date: '2026-03-10', RBC_01: 95, RBC_03: 65, NTG_01: 92, duration: 4.5, drift: 0.4 },
 { date: '2026-03-15', RBC_01: 92, RBC_03: 62, NTG_01: 90, duration: 4.8, drift: 0.8 },
 { date: '2026-03-20', RBC_01: 88, RBC_03: 58, NTG_01: 88, duration: 5.2, drift: 1.5 },
 { date: '2026-03-25', RBC_01: 85, RBC_03: 55, NTG_01: 85, duration: 5.5, drift: 2.1 },
 { date: '2026-03-30', RBC_01: 82, RBC_03: 52, NTG_01: 82, duration: 5.8, drift: 2.8 },
];


interface MacroStatisticsWidgetProps {
 selectedAssets: string[];
}


export const MacroStatisticsWidget: React.FC<MacroStatisticsWidgetProps> = ({ selectedAssets }) => {
 const [activeMetric, setActiveMetric] = useState<'health' | 'duration' | 'drift'>('health');
  const metrics = [
   { id: 'health', label: 'Health Evolution', icon: 'heart-pulse', color: 'text-green-400' },
   { id: 'duration', label: 'Movement Duration', icon: 'clock', color: 'text-blue-400' },
   { id: 'drift', label: 'Performance Drift', icon: 'chart-line', color: 'text-red-400' },
 ];


 const stats = useMemo(() => {
   return [
     { label: 'Mean Value', value: '89.4%', trend: 'down', trendValue: '2.1%' },
     { label: 'Standard Dev.', value: '4.2', trend: 'up', trendValue: '0.5' },
     { label: 'MTBF (Avg)', value: '1.2k h', trend: 'stable', trendValue: '0%' },
     { label: 'Anomalies', value: '3', trend: 'up', trendValue: '+1' },
   ];
 }, [activeMetric, selectedAssets]);


 return (
   <div className="flex bg-[#151B2B]/40 backdrop-blur-md rounded-2xl border border-white/5 shadow-xl overflow-hidden min-h-[450px]">
     {/* Left Panel: Metric Selection */}
     <div className="w-64 border-r border-white/5 flex flex-col bg-[#0B101B]/20">
       <div className="p-4 border-b border-white/5 flex items-center justify-between">
         <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Analysis Metrics</span>
         <Icon name="sliders" className="w-3 h-3 text-white/20" />
       </div>
       <div className="p-3 space-y-2">
         {metrics.map(metric => (
           <button
             key={metric.id}
             onClick={() => setActiveMetric(metric.id as any)}
             className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all ${
               activeMetric === metric.id
                 ? 'bg-indigo-600/10 border-indigo-500/30 text-white shadow-lg'
                 : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'
             }`}
           >
             <Icon name={metric.icon as any} className={`w-4 h-4 ${activeMetric === metric.id ? metric.color : 'text-white/20'}`} />
             <span className="text-[10px] font-black uppercase tracking-wider">{metric.label}</span>
           </button>
         ))}
       </div>
      
       <div className="mt-auto p-4 border-t border-white/5">
         <div className="p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10 space-y-2">
           <div className="flex items-center gap-2">
             <Icon name="circle-info" className="w-3 h-3 text-indigo-400" />
             <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">Trend Logic</span>
           </div>
           <p className="text-[9px] font-bold text-white/40 leading-relaxed">
             Macro-statistics are calculated post-movement using CBM reconstruction error and historical baselines.
           </p>
         </div>
       </div>
     </div>


     {/* Center Panel: Visualization */}
     <div className="flex-1 flex flex-col min-w-0">
       <div className="p-4 border-b border-white/5 flex items-center justify-between bg-[#0B101B]/30">
         <div className="flex items-center gap-3">
           <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
           <span className="text-[10px] font-black text-white uppercase tracking-widest">
             {metrics.find(m => m.id === activeMetric)?.label} • Fleet Comparison
           </span>
         </div>
         <div className="flex items-center gap-2">
           <button className="p-2 hover:bg-white/5 rounded-lg text-white/20 hover:text-white transition-colors">
             <Icon name="download" className="w-3.5 h-3.5" />
           </button>
           <button className="p-2 hover:bg-white/5 rounded-lg text-white/20 hover:text-white transition-colors">
             <Icon name="expand" className="w-3.5 h-3.5" />
           </button>
         </div>
       </div>


       <div className="flex-1 p-6 relative">
         <ResponsiveContainer width="100%" height="100%">
           {activeMetric === 'health' ? (
             <LineChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 domain={[0, 100]}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Legend
                 verticalAlign="top"
                 align="right"
                 iconType="circle"
                 wrapperStyle={{ fontSize: '9px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', paddingBottom: '20px' }}
               />
               {selectedAssets.map((assetId, idx) => (
                 <Line
                   key={assetId}
                   type="monotone"
                   dataKey={assetId}
                   name={assetId.replace('_', ' ')}
                   stroke={['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][idx % 5]}
                   strokeWidth={3}
                   dot={{ r: 4, strokeWidth: 2, stroke: '#151B2B', fill: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][idx % 5] }}
                   activeDot={{ r: 6, strokeWidth: 0 }}
                 />
               ))}
             </LineChart>
           ) : activeMetric === 'duration' ? (
             <BarChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Bar dataKey="duration" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={20} />
             </BarChart>
           ) : (
             <LineChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Line type="monotone" dataKey="drift" stroke="#ef4444" strokeWidth={3} dot={{ fill: '#ef4444', strokeWidth: 2, r: 4, stroke: '#151B2B' }} />
             </LineChart>
           )}
         </ResponsiveContainer>
       </div>
     </div>


     {/* Right Panel: Insights & Stats */}
     <div className="w-64 border-l border-white/5 flex flex-col bg-[#0B101B]/20">
       <div className="p-4 border-b border-white/5 flex items-center justify-between">
         <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Statistical Insights</span>
         <Icon name="calculator" className="w-3 h-3 text-white/20" />
       </div>
       <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
         {stats.map((stat, idx) => (
           <div key={idx} className="bg-white/5 border border-white/5 rounded-2xl p-4 space-y-1.5 hover:bg-white/10 transition-all cursor-default group">
             <span className="text-[9px] font-black text-white/30 uppercase tracking-widest group-hover:text-white/50 transition-colors">{stat.label}</span>
             <div className="flex items-end justify-between">
               <span className="text-xl font-black text-white tracking-tight">{stat.value}</span>
               <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[8px] font-black uppercase ${
                 stat.trend === 'up' ? 'bg-green-500/20 text-green-400' :
                 stat.trend === 'down' ? 'bg-red-500/20 text-red-400' :
                 'bg-white/10 text-white/40'
               }`}>
                 <Icon name={stat.trend === 'up' ? 'arrow-up' : stat.trend === 'down' ? 'arrow-down' : 'minus'} className="w-2 h-2" />
                 {stat.trendValue}
               </div>
             </div>
           </div>
         ))}


         <div className="pt-4 space-y-3">
           <h4 className="text-[9px] font-black text-white/20 uppercase tracking-widest">Detected Anomalies</h4>
           <div className="space-y-2">
             <div className="flex items-center gap-3 p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
               <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
               <div className="flex flex-col">
                 <span className="text-[10px] font-black text-white/80">Drift Anomaly</span>
                 <span className="text-[8px] font-bold text-white/30 uppercase">Mar 24, 2026</span>
               </div>
             </div>
           </div>
         </div>
       </div>
     </div>
   </div>
 );
};




the Asset analytics page, and create all the specifications of those widgets with the responsiveness and the behaviors that the user used to work on that page:


```json
{
  "meta": {
    "document_title": "Assets Analytics Page - Complete Implementation Specification",
    "version": "3.0.0",
    "target_audience": "AI Code Generation Systems (Lovable, v0, Bolt, Cursor, etc.)",
    "purpose": "Generate a fully functional Assets Analytics Page with all widgets, workspace architecture, user interactions, and responsive behaviors",
    "output_type": "Production-ready React/Next.js application",
    "design_system": "Modern enterprise design system with shadcn/ui or similar",
    "state_management": "Redux Toolkit or Zustand recommended",
    "charting_library": "Recharts, Chart.js, or Plotly",
    "table_library": "TanStack Table (React Table v8) with virtualization",
    "styling": "Tailwind CSS with component variants",
    "typescript": "Required - full type safety",
    "accessibility": "WCAG 2.1 AA compliant"
  },

  "project_overview": {
    "page_name": "Assets Analytics Page",
    "legacy_name": "Measurement View",
    "core_purpose": "Fleet-level analytical workspace enabling asset selection via table-first interaction, deep movement-level analysis via generic curve widgets, and long-term trend analysis via macro-statistics widgets",
    "primary_users": [
      "Fleet maintenance engineers",
      "Diagnostic specialists", 
      "Operations managers",
      "Technical analysts"
    ],
    "key_capabilities": [
      "Manage fleets of 300-1000+ assets via high-performance virtualized table",
      "Select assets through table-first interaction model",
      "Analyze movement-level diagnostics with typed data rendering",
      "Compare single asset across multiple movements OR multiple assets at single movement",
      "Track long-term health trends via macro-statistics",
      "Manage thresholds and reference curves",
      "Export analytical data in multiple formats",
      "Navigate from multiple entry points with context preservation"
    ],
    "supported_asset_types": [
      {
        "type": "Point Machine",
        "code": "PM",
        "typical_movement_duration": "~5 seconds",
        "primary_metrics": ["Current", "Voltage", "Position", "RMS"],
        "supports_thresholds": false,
        "supports_negative_rms": false
      },
      {
        "type": "Signal", 
        "code": "SIG",
        "typical_capture_window": "~20 minutes",
        "primary_metrics": ["Current", "Voltage"],
        "supports_thresholds": true,
        "supports_negative_rms": false
      },
      {
        "type": "Track Circuit",
        "code": "TC",
        "typical_capture_window": "Variable",
        "primary_metrics": ["RMS"],
        "supports_thresholds": false,
        "supports_negative_rms": true
      }
    ]
  },

  "technical_architecture": {
    "stack_requirements": {
      "frontend_framework": "React 18+ or Next.js 14+",
      "language": "TypeScript 5+",
      "state_management": "Redux Toolkit or Zustand with persist middleware",
      "styling": "Tailwind CSS 3+ with custom design tokens",
      "component_library": "shadcn/ui or Radix UI primitives",
      "table": "TanStack Table v8 with virtual scrolling",
      "charts": "Recharts or Chart.js with TypeScript types",
      "date_handling": "date-fns or dayjs",
      "form_validation": "Zod or Yup",
      "api_client": "Axios or React Query",
      "build_tool": "Vite or Next.js built-in"
    },

    "folder_structure": {
      "src": {
        "pages": {
          "assets-analytics": "Main page component",
          "_description": "Page-level components and routing"
        },
        "components": {
          "assets-analytics": {
            "GlobalKPIHeader": "Fleet-level KPI cards",
            "FilterContextBar": "Filtering and mode selection",
            "AssetTable": "Virtualized asset table",
            "GenericCurveWidget": "Movement analysis widget",
            "MacroStatisticsWidget": "Trend analysis widget",
            "MapView": "Optional map integration",
            "_description": "Page-specific components"
          },
          "shared": {
            "KPICard": "Reusable KPI card",
            "StatusBadge": "Status indicator",
            "MetricToggle": "Layer toggle component",
            "ExportButton": "Data export",
            "_description": "Shared components"
          }
        },
        "hooks": {
          "useAssetSelection": "Asset selection state management",
          "useComparisonMode": "Comparison mode logic",
          "useMovementData": "Movement data fetching",
          "useGreyingRules": "Greying-out logic",
          "_description": "Custom React hooks"
        },
        "store": {
          "slices": {
            "globalFilters": "Page-level filters",
            "assetSelection": "Selected assets",
            "movementSelection": "Selected movements",
            "dataLayers": "Active metric layers",
            "userPreferences": "User settings"
          },
          "_description": "Redux slices or Zustand stores"
        },
        "types": {
          "asset.types": "Asset type definitions",
          "movement.types": "Movement data types",
          "metric.types": "Metric type definitions",
          "api.types": "API response types",
          "_description": "TypeScript type definitions"
        },
        "utils": {
          "dataTyping": "Metric typing and validation",
          "greyingLogic": "Greying-out rule engine",
          "chartHelpers": "Chart configuration helpers",
          "exportHelpers": "Data export utilities",
          "_description": "Utility functions"
        },
        "services": {
          "assetService": "Asset API calls",
          "movementService": "Movement data API",
          "healthIndicatorService": "Health indicator calculations",
          "_description": "API service layer"
        },
        "constants": {
          "assetTypes": "Asset type configurations",
          "metricTypes": "Metric type definitions",
          "colorPalette": "Chart colors",
          "thresholds": "Default thresholds",
          "_description": "Application constants"
        }
      }
    },

    "state_management_architecture": {
      "global_state": {
        "filters": {
          "assetType": "string[]",
          "timeRange": "{ start: Date, end: Date }",
          "status": "('OK' | 'Warning' | 'Critical')[]",
          "areaStation": "string[]",
          "alarmSeverity": "string[]"
        },
        "assetSelection": {
          "selectedAssetIds": "string[]",
          "comparisonMode": "'single' | 'multi'"
        },
        "movementSelection": {
          "singleMode": "{ assetId: string, movementIds: string[] }",
          "multiMode": "{ assetId: string, movementId: string }[]"
        },
        "dataLayers": {
          "enabledMetrics": "string[]",
          "thresholdVisible": "boolean",
          "reconstructionErrorMode": "'curve' | 'points'",
          "referenceCurveEnabled": "boolean"
        },
        "macroWidget": {
          "selectedMetric": "string",
          "timeRange": "{ start: Date, end: Date }",
          "aggregationLevel": "'raw' | 'daily' | 'weekly' | 'monthly'"
        },
        "userPreferences": {
          "tableColumnVisibility": "Record<string, boolean>",
          "tableColumnOrder": "string[]",
          "chartColors": "Record<string, string>",
          "defaultComparisonMode": "'single' | 'multi'"
        }
      },

      "derived_state": {
        "filteredAssets": "Computed from global filters + asset list",
        "availableMetrics": "Computed from selected asset types",
        "greyedOutAssets": "Computed from comparison mode + selection",
        "greyedOutMetrics": "Computed from comparison mode + metric selection",
        "kpiValues": "Computed from filtered assets"
      },

      "async_state": {
        "assetList": "{ data, loading, error }",
        "movementData": "{ data, loading, error }",
        "macroStatistics": "{ data, loading, error }",
        "healthIndicators": "{ data, loading, error }"
      }
    },

    "data_flow": {
      "flow_001_page_load": [
        "1. User navigates to page (potentially with URL params)",
        "2. Parse URL params to determine initial state",
        "3. Fetch asset list based on user permissions",
        "4. Apply initial filters from URL or defaults",
        "5. Render KPI header, filter bar, and asset table",
        "6. Widgets show empty state prompting asset selection"
      ],

      "flow_002_asset_selection": [
        "1. User selects asset(s) from table",
        "2. Update assetSelection state",
        "3. Apply greying-out rules based on comparison mode",
        "4. Fetch movement list for selected asset(s)",
        "5. Update movement selector UI",
        "6. Widgets remain in empty state until movements selected"
      ],

      "flow_003_movement_selection": [
        "1. User selects movement(s) from movement selector",
        "2. Update movementSelection state",
        "3. Fetch detailed movement data",
        "4. Render curves in Generic Curve Widget",
        "5. Update right panel with contextual insights"
      ],

      "flow_004_mode_switch": [
        "1. User toggles comparison mode",
        "2. Update comparisonMode state",
        "3. Apply greying-out rules for new mode",
        "4. Reorganize movement selector UI",
        "5. Clear invalid selections (e.g., multiple movements in multi-asset mode)",
        "6. Show toast notification explaining mode change",
        "7. Re-render widgets with new constraints"
      ],

      "flow_005_layer_toggle": [
        "1. User toggles metric layer",
        "2. Update dataLayers state",
        "3. Re-render chart with new layer configuration",
        "4. Maintain zoom/pan state if possible"
      ],

      "flow_006_export": [
        "1. User clicks export button",
        "2. Show export configuration modal",
        "3. User selects format and scope",
        "4. Generate export file (client-side or server-side)",
        "5. Trigger download",
        "6. Log export event for audit"
      ]
    },

    "responsive_breakpoints": {
      "mobile": "< 768px",
      "tablet": "768px - 1279px", 
      "desktop": "1280px - 1919px",
      "wide": ">= 1920px"
    }
  },

  "component_specifications": {
    "component_001_global_kpi_header": {
      "component_name": "GlobalKPIHeader",
      "file_path": "src/components/assets-analytics/GlobalKPIHeader.tsx",
      
      "purpose": "Display fleet-level health indicators that update based on current filter scope",
      
      "props_interface": {
        "filteredAssets": "Asset[]",
        "loading": "boolean",
        "onKPIClick": "(kpiType: KPIType) => void"
      },

      "kpi_cards": [
        {
          "id": "total_assets",
          "label": "Total Assets",
          "calculation": "filteredAssets.length",
          "icon": "Database",
          "color": "neutral",
          "clickable": false
        },
        {
          "id": "operational",
          "label": "Operational",
          "calculation": "filteredAssets.filter(a => a.status === 'OK').length",
          "icon": "CheckCircle",
          "color": "success",
          "clickable": true,
          "click_action": "Filter to show only operational assets"
        },
        {
          "id": "warning",
          "label": "Warning", 
          "calculation": "filteredAssets.filter(a => a.status === 'Warning').length",
          "icon": "AlertTriangle",
          "color": "warning",
          "clickable": true,
          "click_action": "Filter to show only warning assets"
        },
        {
          "id": "critical",
          "label": "Critical",
          "calculation": "filteredAssets.filter(a => a.status === 'Critical').length",
          "icon": "XCircle",
          "color": "danger",
          "clickable": true,
          "click_action": "Filter to show only critical assets"
        },
        {
          "id": "active_alarms",
          "label": "Active Alarms",
          "calculation": "filteredAssets.reduce((sum, a) => sum + a.activeAlarms, 0)",
          "icon": "Bell",
          "color": "danger",
          "clickable": true,
          "click_action": "Navigate to Alarm View with current filter context"
        },
        {
          "id": "fleet_health",
          "label": "Fleet Health",
          "calculation": "Average of most recent health indicators",
          "icon": "Activity",
          "color": "info",
          "display_format": "Percentage with trend arrow",
          "trend_calculation": "Compare to previous period average",
          "clickable": false
        }
      ],

      "layout": {
        "desktop": "Grid with 6 columns (one card per column)",
        "tablet": "Grid with 3 columns (2 rows)",
        "mobile": "Grid with 2 columns (3 rows)"
      },

      "styling": {
        "container": "bg-white dark:bg-gray-800 shadow-sm rounded-lg p-4 mb-6",
        "grid": "grid grid-cols-6 tablet:grid-cols-3 mobile:grid-cols-2 gap-4",
        "card": "flex flex-col items-center justify-center p-4 rounded-md border border-gray-200 hover:border-gray-300 transition-all",
        "card_clickable": "cursor-pointer hover:shadow-md",
        "icon": "w-8 h-8 mb-2",
        "label": "text-sm text-gray-600 dark:text-gray-400",
        "value": "text-3xl font-bold",
        "trend": "text-sm flex items-center gap-1 mt-1"
      },

      "behavior": {
        "update_trigger": "filteredAssets prop change",
        "loading_state": "Skeleton loaders for each card",
        "click_handling": "Call onKPIClick with kpiType if clickable",
        "animation": "Fade-in on mount, number count-up animation on update"
      },

      "accessibility": {
        "card_role": "button for clickable cards, article for non-clickable",
        "aria_label": "Descriptive label for each card",
        "keyboard_navigation": "Tab through clickable cards, Enter to activate"
      },

      "code_structure": {
        "imports": [
          "React, useMemo from 'react'",
          "Icons from 'lucide-react'",
          "Card components from '@/components/ui/card'",
          "Skeleton from '@/components/ui/skeleton'"
        ],
        "main_component": "Functional component with TypeScript",
        "sub_components": [
          "KPICard - renders individual KPI card",
          "TrendIndicator - renders trend arrow and percentage"
        ],
        "hooks_used": [
          "useMemo for KPI calculations to prevent unnecessary re-renders"
        ]
      }
    },

    "component_002_filter_context_bar": {
      "component_name": "FilterContextBar",
      "file_path": "src/components/assets-analytics/FilterContextBar.tsx",

      "purpose": "Define and communicate current analysis scope, manage filters and comparison mode",

      "props_interface": {
        "filters": "GlobalFilters",
        "comparisonMode": "'single' | 'multi'",
        "onFiltersChange": "(filters: GlobalFilters) => void",
        "onComparisonModeChange": "(mode: 'single' | 'multi') => void",
        "assetTypeOptions": "AssetType[]",
        "areaStationOptions": "AreaStation[]"
      },

      "filter_components": [
        {
          "id": "asset_type_filter",
          "type": "multi-select",
          "label": "Asset Type",
          "component": "MultiSelectDropdown",
          "options": "assetTypeOptions",
          "display_format": "Checkboxes with asset type icons",
          "default": "All selected",
          "behavior": "Update filters.assetType on change"
        },
        {
          "id": "time_range_filter",
          "type": "date-range-picker",
          "label": "Time Range",
          "component": "DateRangePicker",
          "presets": ["Last 24h", "Last 7d", "Last 30d", "Last 90d", "Custom"],
          "default": "Last 7d",
          "behavior": "Update filters.timeRange on change"
        },
        {
          "id": "status_filter",
          "type": "multi-select",
          "label": "Status",
          "component": "CheckboxGroup",
          "options": ["OK", "Warning", "Critical"],
          "default": "All selected",
          "behavior": "Update filters.status on change"
        },
        {
          "id": "area_station_filter",
          "type": "hierarchical-select",
          "label": "Area / Station",
          "component": "HierarchicalSelect",
          "options": "areaStationOptions",
          "searchable": true,
          "default": "All",
          "behavior": "Update filters.areaStation on change"
        },
        {
          "id": "alarm_severity_filter",
          "type": "multi-select",
          "label": "Alarm Severity",
          "component": "MultiSelectDropdown",
          "options": ["Critical", "Minor", "No alarms"],
          "default": "All",
          "behavior": "Update filters.alarmSeverity on change"
        }
      ],

      "comparison_mode_toggle": {
        "component": "SegmentedControl",
        "position": "Right side of filter bar",
        "options": [
          {
            "value": "single",
            "label": "Single Asset",
            "icon": "User",
            "tooltip": "Compare multiple movements for one asset"
          },
          {
            "value": "multi",
            "label": "Multi-Asset",
            "icon": "Users",
            "tooltip": "Compare same movement across multiple assets"
          }
        ],
        "default": "single",
        "behavior": "Call onComparisonModeChange on toggle, show confirmation if selection will be cleared"
      },

      "active_filters_display": {
        "component": "FilterChips",
        "position": "Below filter controls",
        "display_logic": "Show chip for each active filter (excluding 'All' selections)",
        "chip_format": "FilterLabel: Value(s)",
        "remove_action": "Click X to remove individual filter",
        "clear_all_button": "Clear All Filters button shown when any filter active"
      },

      "layout": {
        "desktop": "Horizontal flex layout with filters on left, mode toggle on right",
        "tablet": "Wrap filters to 2 rows if needed",
        "mobile": "Stack filters vertically, mode toggle at top"
      },

      "styling": {
        "container": "bg-white dark:bg-gray-800 shadow-sm rounded-lg p-4 mb-4 sticky top-0 z-10",
        "filters_row": "flex flex-wrap gap-4 items-center",
        "filter_component": "min-w-[200px]",
        "mode_toggle": "ml-auto",
        "chips_row": "flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-200"
      },

      "behavior": {
        "filter_change": "Debounce filter updates by 300ms to prevent excessive re-renders",
        "mode_change": "Show confirmation dialog if switching mode will clear current selection",
        "url_sync": "Sync filter state with URL query parameters",
        "persistence": "Save filter preferences to localStorage"
      },

      "accessibility": {
        "filter_labels": "Proper label association with controls",
        "keyboard_navigation": "Tab through filters, Arrow keys within dropdowns",
        "screen_reader": "Announce filter changes and active filter count"
      },

      "code_structure": {
        "imports": [
          "React, useState, useEffect, useCallback from 'react'",
          "Filter components from '@/components/ui'",
          "Icons from 'lucide-react'",
          "useDebounce from '@/hooks/useDebounce'",
          "useQueryParams from '@/hooks/useQueryParams'"
        ],
        "state_management": "Local state for filter UI, emit changes via onFiltersChange",
        "sub_components": [
          "FilterChip - individual filter chip",
          "ClearFiltersButton - clear all button"
        ]
      }
    },

    "component_003_asset_table": {
      "component_name": "AssetTable",
      "file_path": "src/components/assets-analytics/AssetTable.tsx",

      "purpose": "Primary asset selection interface with virtualized table for 1000+ assets",

      "props_interface": {
        "assets": "Asset[]",
        "selectedAssetIds": "string[]",
        "comparisonMode": "'single' | 'multi'",
        "greyedOutAssetIds": "string[]",
        "onSelectionChange": "(assetIds: string[]) => void",
        "onAssetClick": "(assetId: string) => void",
        "loading": "boolean"
      },

      "column_definitions": [
        {
          "id": "selection",
          "header": "Checkbox for select all",
          "cell": "Checkbox (radio in single mode, checkbox in multi mode)",
          "width": 40,
          "sticky": "left",
          "sortable": false,
          "behavior": "Single-select in single mode, multi-select in multi mode"
        },
        {
          "id": "assetName",
          "header": "Asset Name / ID",
          "accessor": "name",
          "width": 180,
          "sticky": "left after selection",
          "sortable": true,
          "filterable": true,
          "cell_render": "Bold text, clickable, shows icon for asset type",
          "click_action": "Select asset and scroll to it if needed"
        },
        {
          "id": "type",
          "header": "Type",
          "accessor": "type",
          "width": 120,
          "sortable": true,
          "filterable": true,
          "cell_render": "Icon + text label with type-specific color",
          "filter_type": "Multi-select dropdown"
        },
        {
          "id": "areaStation",
          "header": "Area / Station",
          "accessor": "location",
          "width": 150,
          "sortable": true,
          "filterable": true,
          "cell_render": "Hierarchical display (Area > Station)",
          "filter_type": "Hierarchical search"
        },
        {
          "id": "status",
          "header": "Status",
          "accessor": "status",
          "width": 100,
          "sortable": true,
          "filterable": true,
          "cell_render": "Status badge (OK=green, Warning=amber, Critical=red)",
          "filter_type": "Multi-select checkboxes"
        },
        {
          "id": "healthIndicator",
          "header": "Health Indicator",
          "accessor": "healthIndicator",
          "width": 120,
          "sortable": true,
          "filterable": true,
          "cell_render": "Percentage bar with color gradient based on value",
          "filter_type": "Range slider",
          "tooltip": "Shows calculation timestamp on hover"
        },
        {
          "id": "alarmStatus",
          "header": "Alarm Status",
          "accessor": "activeAlarms",
          "width": 120,
          "sortable": true,
          "filterable": true,
          "cell_render": "Severity badge with count (e.g., '3 Critical')",
          "click_action": "Navigate to Alarm Detail View for this asset",
          "filter_type": "Multi-select dropdown"
        },
        {
          "id": "lastActivity",
          "header": "Last Activity",
          "accessor": "lastActivityTimestamp",
          "width": 140,
          "sortable": true,
          "filterable": true,
          "cell_render": "Relative time (e.g., '2h ago')",
          "tooltip": "Shows absolute timestamp on hover",
          "filter_type": "Date range"
        },
        {
          "id": "rNumber",
          "header": "R Number",
          "accessor": "rNumber",
          "width": 120,
          "sortable": true,
          "filterable": true,
          "searchable": true,
          "cell_render": "Monospace text",
          "filter_type": "Text search"
        },
        {
          "id": "ipAddress",
          "header": "IP Address",
          "accessor": "ipAddress",
          "width": 140,
          "sortable": true,
          "filterable": true,
          "searchable": true,
          "cell_render": "Monospace text with copy button",
          "filter_type": "Text search"
        },
        {
          "id": "actions",
          "header": "Actions",
          "width": 80,
          "sticky": "right",
          "sortable": false,
          "cell_render": "Three-dot menu button",
          "menu_items": [
            "View details",
            "View on map",
            "View alarms",
            "Export data",
            "Set as reference"
          ]
        }
      ],

      "table_features": {
        "virtualization": {
          "enabled": true,
          "library": "TanStack Table Virtual",
          "estimated_row_height": 48,
          "overscan": 10,
          "purpose": "Handle 1000+ assets smoothly"
        },

        "sorting": {
          "enabled": true,
          "multi_column": true,
          "default_sort": { "column": "assetName", "direction": "asc" },
          "sort_indicator": "Arrow icon in column header",
          "behavior": "Click header to sort, shift+click for multi-column"
        },

        "filtering": {
          "column_filters": true,
          "global_search": {
            "enabled": true,
            "position": "Top-right of table",
            "search_columns": ["assetName", "rNumber", "ipAddress", "areaStation"],
            "debounce": 300,
            "placeholder": "Search assets..."
          },
          "filter_ui": "Column header filter icon, click to open filter popover"
        },

        "selection": {
          "single_mode_behavior": {
            "selection_type": "Radio button behavior",
            "on_select": "Deselect previous, select new, grey out all others",
            "visual_feedback": "Selected row highlighted with primary color background"
          },
          "multi_mode_behavior": {
            "selection_type": "Checkbox behavior",
            "select_all": "Header checkbox selects all visible (filtered) assets",
            "bulk_limit_warning": "Show warning if more than 10 assets selected",
            "visual_feedback": "Selected rows highlighted"
          }
        },

        "greying_out": {
          "trigger": "greyedOutAssetIds prop",
          "visual_treatment": "50% opacity, not-allowed cursor, disabled checkbox",
          "tooltip": "Explains why asset is greyed out",
          "examples": [
            "Single mode: 'Switch to Multi-Asset mode to select multiple assets'",
            "No movement data: 'No movement data available for selected time range'"
          ]
        },

        "column_customization": {
          "show_hide_columns": "Gear menu to toggle column visibility",
          "reorder_columns": "Drag column headers to reorder",
          "resize_columns": "Drag column divider to resize",
          "save_preferences": "Auto-save to localStorage"
        },

        "pagination": {
          "type": "Infinite scroll (virtualized) or traditional pagination",
          "page_size_options": [50, 100, 200, 500],
          "default_page_size": 100,
          "total_count_display": "Showing X-Y of Z assets"
        },

        "export": {
          "button_position": "Top-right toolbar",
          "formats": ["CSV", "Excel"],
          "scope_options": ["Selected assets", "Filtered assets", "All assets"]
        }
      },

      "layout": {
        "desktop": "Full table with all columns visible, horizontal scroll if needed",
        "tablet": "Horizontal scroll enabled, sticky first column",
        "mobile": "Transform to card-based list view showing key columns only"
      },

      "styling": {
        "container": "bg-white dark:bg-gray-800 shadow-sm rounded-lg overflow-hidden mb-6",
        "toolbar": "flex justify-between items-center p-4 border-b border-gray-200",
        "table": "w-full border-collapse",
        "header_row": "bg-gray-50 dark:bg-gray-700 border-b border-gray-200",
        "header_cell": "px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300",
        "body_row": "border-b border-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors",
        "body_row_selected": "bg-blue-50 dark:bg-blue-900/20",
        "body_row_greyed": "opacity-50 cursor-not-allowed",
        "body_cell": "px-4 py-3 text-sm text-gray-900 dark:text-gray-100",
        "sticky_column": "sticky bg-white dark:bg-gray-800 z-10"
      },

      "behavior": {
        "selection_change": "Call onSelectionChange with new array of selected asset IDs",
        "row_click": "Select asset (respecting single/multi mode)",
        "checkbox_click": "Toggle selection without triggering row click",
        "action_menu_click": "Open action menu, trigger respective action",
        "performance": "Virtualization ensures 60fps scrolling with 1000+ rows"
      },

      "accessibility": {
        "table_role": "grid role with row and gridcell roles",
        "column_headers": "th elements with proper scope",
        "keyboard_navigation": "Arrow keys to navigate cells, Space to select, Enter to activate",
        "screen_reader": "Announce row selection and total count",
        "focus_management": "Visible focus indicators, focus trap in action menus"
      },

      "empty_states": {
        "no_assets": {
          "condition": "assets.length === 0 && !loading",
          "display": "Empty state illustration with message 'No assets found'",
          "action": "Clear filters button if filters active"
        },
        "loading": {
          "condition": "loading === true",
          "display": "Skeleton rows (10 rows) with loading animation"
        },
        "no_filtered_results": {
          "condition": "filteredAssets.length === 0 && assets.length > 0",
          "display": "Message 'No assets match your filters'",
          "action": "Clear filters button"
        }
      },

      "code_structure": {
        "imports": [
          "React, useMemo, useCallback from 'react'",
          "useReactTable, getCoreRowModel, getSortedRowModel, getFilteredRowModel from '@tanstack/react-table'",
          "useVirtualizer from '@tanstack/react-virtual'",
          "Table components from '@/components/ui/table'",
          "Icons from 'lucide-react'",
          "Badge from '@/components/ui/badge'"
        ],
        "table_setup": "Configure TanStack Table with column definitions, data, state",
        "virtualization_setup": "Configure virtualizer with table row count and estimated size",
        "sub_components": [
          "TableToolbar - search, export, column customization",
          "TableHeader - sortable column headers with filter icons",
          "TableRow - virtualized row component",
          "ActionMenu - dropdown menu for row actions"
        ],
        "performance_optimizations": [
          "useMemo for column definitions and filtered data",
          "useCallback for event handlers",
          "React.memo for row components",
          "Virtualization for large datasets"
        ]
      }
    },

    "component_004_generic_curve_widget": {
      "component_name": "GenericCurveWidget",
      "file_path": "src/components/assets-analytics/GenericCurveWidget.tsx",

      "purpose": "Unified movement-level analytical engine with typed data rendering, layer management, and mode-aware constraints",

      "props_interface": {
        "selectedAssets": "Asset[]",
        "selectedMovements": "Movement[]",
        "comparisonMode": "'single' | 'multi'",
        "enabledMetrics": "string[]",
        "onMetricsChange": "(metrics: string[]) => void",
        "thresholdVisible": "boolean",
        "onThresholdVisibleChange": "(visible: boolean) => void",
        "referenceCurve": "ReferenceCurve | null",
        "onReferenceCurveChange": "(curve: ReferenceCurve | null) => void"
      },

      "widget_layout": {
        "structure": "Three-panel layout: Left (20%), Center (60%), Right (20%)",
        
        "left_panel": {
          "sections": [
            {
              "id": "asset_selector",
              "label": "Selected Assets",
              "content": "List of selected assets from table",
              "single_mode": "Shows single asset name",
              "multi_mode": "Shows list of assets with movement dropdown per asset",
              "interaction": "Click to deselect (returns to table)"
            },
            {
              "id": "movement_selector",
              "label": "Movements",
              "single_mode": {
                "display": "Multi-select list of movements",
                "format": "Checkbox list with date/time and duration",
                "sort": "Reverse chronological",
                "limit_warning": "Show warning if more than 8 movements selected"
              },
              "multi_mode": {
                "display": "Dropdown per asset in asset list",
                "format": "Single-select dropdown",
                "enforcement": "Strictly one movement per asset",
                "validation": "Disable additional selections if limit reached"
              }
            },
            {
              "id": "data_layers",
              "label": "Data Layers",
              "content": "Toggleable metric layers",
              "layers": [
                {
                  "id": "voltage",
                  "label": "Voltage",
                  "color": "#EF4444",
                  "available_for": ["PM", "SIG"],
                  "unavailable_tooltip": "Voltage not available for Track Circuits"
                },
                {
                  "id": "current",
                  "label": "Current",
                  "color": "#3B82F6",
                  "available_for": ["PM", "SIG"],
                  "unavailable_tooltip": "Current not available for Track Circuits"
                },
                {
                  "id": "position",
                  "label": "Position",
                  "color": "#10B981",
                  "available_for": ["PM"],
                  "unavailable_tooltip": "Position only available for Point Machines"
                },
                {
                  "id": "rms",
                  "label": "RMS",
                  "color": "#8B5CF6",
                  "available_for": ["PM", "TC"],
                  "unavailable_tooltip": "RMS not available for Signals"
                },
                {
                  "id": "health_indicator",
                  "label": "Health Indicator",
                  "color": "#F59E0B",
                  "available_for": ["PM", "SIG", "TC"],
                  "unavailable_tooltip": null
                },
                {
                  "id": "thresholds",
                  "label": "Thresholds",
                  "color": "#EF4444",
                  "available_for": ["SIG"],
                  "unavailable_tooltip": "Thresholds only available for Signals",
                  "sub_options": ["Upper Threshold", "Lower Threshold"]
                },
                {
                  "id": "reconstruction_error",
                  "label": "Reconstruction Error",
                  "color": "#F97316",
                  "available_for": ["PM", "SIG", "TC"],
                  "display_mode_selector": {
                    "options": ["Curve", "Points"],
                    "default": "Points"
                  }
                }
              ],
              "common_unit_enforcement": {
                "trigger": "Multi-asset mode AND multiple assets selected",
                "behavior": "If voltage selected for one asset, grey out all non-voltage metrics",
                "visual": "Greyed out metrics with tooltip explaining common unit requirement"
              }
            },
            {
              "id": "reference_curve",
              "label": "Reference Curve",
              "toggle": "Checkbox to enable",
              "source_selector": {
                "type": "Dropdown",
                "options": [
                  "Select from movement history",
                  "Use reference asset movement",
                  "Upload custom reference"
                ]
              },
              "display": "Dashed line overlay on graph"
            }
          ]
        },

        "center_panel": {
          "component": "MultiLineCurveGraph",
          "chart_library": "Recharts or Chart.js",
          
          "axes": {
            "x_axis": {
              "label": "Time (seconds)",
              "type": "linear",
              "domain": "Auto-adjusted based on movement duration",
              "grid": true
            },
            "y_axis_primary": {
              "label": "Dynamic based on active metric(s)",
              "type": "linear",
              "domain": "Auto-adjusted, supports negative values if RMS for TC",
              "grid": true
            },
            "y_axis_secondary": {
              "enabled": "Optional for dual-axis if needed",
              "position": "right"
            }
          },

          "curve_rendering": {
            "line_style": "Solid for data, dashed for reference",
            "line_width": 2,
            "point_markers": "Enabled for reconstruction error points mode",
            "colors": "From metric type definitions, user-customizable",
            "opacity": 1,
            "legend": {
              "position": "bottom",
              "interactive": true,
              "click_behavior": "Toggle curve visibility"
            }
          },

          "threshold_rendering": {
            "condition": "thresholdVisible && asset type is Signal",
            "display": "Horizontal dashed lines",
            "color": "Red (#EF4444) with 70% opacity",
            "labels": "Threshold value on y-axis",
            "editable": {
              "enabled": "If user has edit permission",
              "interaction": "Double-click threshold line to edit value",
              "validation": "Upper > Lower, within valid range",
              "save": "Update threshold in backend, refresh graph"
            }
          },

          "interactions": {
            "zoom": {
              "enabled": true,
              "method": "Mouse wheel or pinch gesture",
              "constraint": "X-axis only or both axes",
              "reset": "Reset zoom button in toolbar"
            },
            "pan": {
              "enabled": true,
              "method": "Click and drag",
              "constraint": "Works only when zoomed in"
            },
            "tooltip": {
              "enabled": true,
              "trigger": "Hover over curve",
              "content": [
                "Time value",
                "Metric value(s)",
                "Asset name if multi-asset",
                "Movement timestamp"
              ],
              "style": "Dark background, white text, rounded corners"
            },
            "crosshair": {
              "enabled": true,
              "style": "Vertical line following mouse"
            }
          },

          "visual_clarity_rules": {
            "max_curves": 8,
            "warning_threshold": 6,
            "warning_message": "Too many curves may reduce readability. Consider reducing selection.",
            "color_distinctness": "Ensure sufficient contrast between curve colors",
            "legend_grouping": "Group by asset in multi-asset mode, by movement in single mode"
          },

          "empty_state": {
            "condition": "No movements selected",
            "display": "Message: 'Select movements from the left panel to view curves'",
            "illustration": "Empty graph placeholder"
          },

          "loading_state": {
            "condition": "Movement data loading",
            "display": "Skeleton graph with loading spinner",
            "message": "Loading movement data..."
          },

          "error_state": {
            "condition": "Error loading movement data",
            "display": "Error icon with message",
            "action": "Retry button"
          }
        },

        "right_panel": {
          "sections": [
            {
              "id": "asset_info",
              "label": "Asset Information",
              "content": [
                "Asset name/ID",
                "Asset type with icon",
                "Location (Area > Station)",
                "Current status badge",
                "Last activity timestamp"
              ],
              "update_trigger": "Asset selection change"
            },
            {
              "id": "movement_info",
              "label": "Movement Information",
              "content": [
                "Movement timestamp",
                "Duration",
                "Status (success/failure)",
                "Operator or trigger"
              ],
              "multi_movement_display": "Summary stats if multiple movements",
              "update_trigger": "Movement selection change"
            },
            {
              "id": "active_alerts",
              "label": "Active Alerts",
              "content": "List of active alarms for selected asset(s)",
              "item_format": "Severity badge + alert message",
              "click_action": "Navigate to Alarm Detail View",
              "empty_state": "No active alerts"
            },
            {
              "id": "health_kpis",
              "label": "Health KPIs",
              "metrics": [
                {
                  "label": "Health Indicator",
                  "value": "Most recent health score",
                  "display": "Percentage with trend arrow",
                  "trend": "Compare to previous movement or period average"
                },
                {
                  "label": "MTBF",
                  "value": "Mean time between failures",
                  "display": "Days or hours"
                },
                {
                  "label": "Movement Count",
                  "value": "Count in selected time range",
                  "display": "Number"
                }
              ]
            },
            {
              "id": "drift_detection",
              "label": "Drift Insights",
              "content": "AI/rule-based drift detection results",
              "item_format": "Icon + severity + message",
              "example": "Warning: Increasing current trend detected over last 30 days",
              "click_action": "Expand to show detailed drift analysis"
            },
            {
              "id": "configuration",
              "label": null,
              "content": "Gear icon button",
              "click_action": "Open widget configuration modal",
              
              "configuration_modal": {
                "title": "Curve Widget Settings",
                "tabs": [
                  {
                    "label": "Display",
                    "controls": [
                      { "type": "slider", "label": "Line width", "range": [1, 5], "default": 2 },
                      { "type": "toggle", "label": "Show grid lines", "default": true },
                      { "type": "toggle", "label": "Show legend", "default": true },
                      { "type": "toggle", "label": "Show tooltips", "default": true }
                    ]
                  },
                  {
                    "label": "Metrics",
                    "controls": [
                      { "type": "color-picker", "label": "Voltage color", "default": "#EF4444" },
                      { "type": "color-picker", "label": "Current color", "default": "#3B82F6" },
                      { "type": "select", "label": "Y-axis range", "options": ["Auto", "Manual"], "default": "Auto" }
                    ]
                  },
                  {
                    "label": "Thresholds",
                    "available_for": "Signals only",
                    "controls": [
                      { "type": "number", "label": "Upper threshold", "unit": "V or A" },
                      { "type": "number", "label": "Lower threshold", "unit": "V or A" },
                      { "type": "color-picker", "label": "Threshold color", "default": "#EF4444" },
                      { "type": "toggle", "label": "Show thresholds", "default": true }
                    ]
                  },
                  {
                    "label": "Export",
                    "controls": [
                      { "type": "select", "label": "Export format", "options": ["CSV", "Excel", "JSON"], "default": "CSV" },
                      { "type": "select", "label": "Export scope", "options": ["Visible data", "All selected"], "default": "Visible data" },
                      { "type": "toggle", "label": "Include metadata", "default": true },
                      { "type": "button", "label": "Download", "action": "Trigger export" }
                    ]
                  }
                ],
                "actions": {
                  "save": "Save configuration to user preferences",
                  "reset": "Reset to default settings",
                  "cancel": "Close without saving"
                }
              }
            }
          ]
        }
      },

      "mode_specific_behaviors": {
        "single_asset_mode": {
          "asset_selection": "Show single selected asset name in left panel",
          "movement_selection": "Multi-select list of movements",
          "data_layers": "Mixed units allowed (e.g., voltage + current simultaneously)",
          "graph_legend": "Grouped by movement (e.g., 'Movement 1 - Voltage', 'Movement 1 - Current')",
          "use_case": "Compare how same asset behaved across different movements"
        },

        "multi_asset_mode": {
          "asset_selection": "List of selected assets with movement dropdown per asset",
          "movement_selection": "Single-select dropdown per asset, strictly one movement each",
          "data_layers": "Common unit enforced - if voltage selected, only voltage available for all assets",
          "graph_legend": "Grouped by asset (e.g., 'Asset A - Voltage', 'Asset B - Voltage')",
          "use_case": "Compare how different assets behaved in same context"
        }
      },

      "greying_out_implementation": {
        "rules": [
          {
            "condition": "Single asset mode active",
            "target": "All assets except selected in left panel asset list",
            "visual": "50% opacity, disabled",
            "tooltip": "Switch to Multi-Asset mode to select multiple assets"
          },
          {
            "condition": "Multi-asset mode + voltage selected for one asset",
            "target": "All non-voltage metric toggles",
            "visual": "50% opacity, disabled checkboxes",
            "tooltip": "Only common units can be compared in multi-asset mode"
          },
          {
            "condition": "Multi-asset mode + one movement selected for asset",
            "target": "Other movements in that asset's dropdown",
            "visual": "Disabled dropdown options",
            "tooltip": "Only one movement per asset allowed in multi-asset mode"
          },
          {
            "condition": "Metric not available for selected asset type",
            "target": "Metric toggle (e.g., Position for Signals)",
            "visual": "50% opacity, disabled checkbox",
            "tooltip": "Position not available for Signals"
          },
          {
            "condition": "User lacks threshold edit permission",
            "target": "Threshold value input fields",
            "visual": "Read-only, greyed out",
            "tooltip": "You do not have permission to edit thresholds"
          }
        ]
      },

      "data_typing_system": {
        "purpose": "Automatic rendering adaptation based on metric type metadata",
        "implementation": {
          "metric_definitions": "Centralized constant defining each metric type with unit, axis label, color, supports_negative flag",
          "incoming_data_structure": "Each data point tagged with metricType: 'voltage' | 'current' | 'position' | 'rms' | 'health_indicator' | 'reconstruction_error'",
          "rendering_logic": "Switch on metricType to determine axis configuration, color, display format",
          "example": "If metricType === 'rms' && assetType === 'TC', enable negative y-axis values"
        }
      },

      "performance_optimization": {
        "data_downsampling": "For movements with >10,000 data points, downsample to ~1,000 points for display",
        "lazy_rendering": "Only render visible portion of graph, lazy load on zoom/pan",
        "debounced_updates": "Debounce layer toggle changes by 100ms",
        "memoization": "Memoize expensive calculations like data transformations",
        "web_workers": "Use web workers for data processing if available"
      },

      "accessibility": {
        "keyboard_navigation": "Tab through left panel controls, arrow keys within lists",
        "screen_reader": "Announce layer changes, asset/movement selection changes",
        "focus_management": "Visible focus indicators, focus trap in modals",
        "aria_labels": "All interactive elements have descriptive labels"
      },

      "code_structure": {
        "imports": [
          "React, useState, useEffect, useMemo, useCallback from 'react'",
          "Recharts components (LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer)",
          "UI components from '@/components/ui'",
          "Icons from 'lucide-react'",
          "useMovementData from '@/hooks/useMovementData'",
          "METRIC_DEFINITIONS from '@/constants/metricTypes'"
        ],
        "main_component": "GenericCurveWidget - orchestrates three panels",
        "sub_components": [
          "LeftPanel - asset, movement, layer selection",
          "CenterPanel - graph rendering",
          "RightPanel - contextual insights",
          "ConfigurationModal - settings dialog",
          "ThresholdEditor - inline threshold editing",
          "ExportDialog - export configuration"
        ],
        "custom_hooks": [
          "useGreyingRules - compute greyed out items based on mode and selection",
          "useChartData - transform movement data to chart-ready format",
          "useCommonUnitEnforcement - enforce common unit rule in multi-asset mode"
        ],
        "state_management": "Local state for UI, Redux/Zustand for selections and preferences"
      }
    },

    "component_005_macro_statistics_widget": {
      "component_name": "MacroStatisticsWidget",
      "file_path": "src/components/assets-analytics/MacroStatisticsWidget.tsx",

      "purpose": "Long-term trend analysis widget showing time-stamp-based evolution curves for macro-level metrics",

      "props_interface": {
        "selectedAssets": "Asset[]",
        "selectedMetric": "MacroMetricType",
        "onMetricChange": "(metric: MacroMetricType) => void",
        "timeRange": "{ start: Date, end: Date }",
        "aggregationLevel": "'raw' | 'daily' | 'weekly' | 'monthly'",
        "onAggregationChange": "(level: AggregationLevel) => void"
      },

      "supported_metrics": [
        {
          "id": "movement_duration",
          "label": "Movement Duration",
          "unit": "seconds",
          "y_axis_label": "Duration (s)",
          "chart_type": "line",
          "calculation": "End timestamp - start timestamp per movement",
          "use_case": "Track if movements slowing down over time"
        },
        {
          "id": "health_indicator",
          "label": "Health Indicator",
          "unit": "score (0-100)",
          "y_axis_label": "Health Score",
          "chart_type": "line",
          "calculation": "Post-movement health score from CBM model",
          "use_case": "Track asset health evolution and degradation",
          "thresholds": {
            "warning": 70,
            "critical": 50,
            "display": "Horizontal dashed lines on chart"
          }
        },
        {
          "id": "energy_consumption",
          "label": "Energy Consumption",
          "unit": "joules",
          "y_axis_label": "Energy (J)",
          "chart_type": "line",
          "calculation": "Integral of power over movement duration",
          "use_case": "Identify energy efficiency trends"
        },
        {
          "id": "reconstruction_error",
          "label": "Reconstruction Error",
          "unit": "error value",
          "y_axis_label": "Reconstruction Error",
          "chart_type": "line",
          "calculation": "CBM model reconstruction error per movement",
          "use_case": "Track model accuracy and behavioral drift"
        },
        {
          "id": "movement_count",
          "label": "Movement Count",
          "unit": "count",
          "y_axis_label": "Count",
          "chart_type": "bar",
          "calculation": "Number of movements per time period",
          "use_case": "Track operational activity patterns"
        }
      ],

      "widget_layout": {
        "structure": "Three-panel layout similar to curve widget",

        "left_panel": {
          "width": "20%",
          "sections": [
            {
              "id": "metric_selector",
              "label": "Select Metric",
              "component": "RadioGroup",
              "options": "supported_metrics",
              "default": "health_indicator",
              "behavior": "Single metric displayed at a time for clarity"
            },
            {
              "id": "asset_selector",
              "label": "Assets to Compare",
              "component": "CheckboxList",
              "source": "selectedAssets from table",
              "selection_type": "Multi-select",
              "limit": 10,
              "limit_warning": "Recommend max 5-10 assets for readability",
              "color_assignment": "Each asset assigned distinct color for trend line"
            },
            {
              "id": "time_range",
              "label": "Time Range",
              "component": "DateRangePicker",
              "linked_to": "Global time explorer",
              "presets": ["Last 7d", "Last 30d", "Last 90d", "Last 6mo", "Last year", "Custom"],
              "default": "Last 30d"
            },
            {
              "id": "aggregation",
              "label": "Aggregation",
              "component": "Select",
              "options": ["Raw data points", "Daily average", "Weekly average", "Monthly average"],
              "default": "Raw data points",
              "purpose": "Reduce noise for long time ranges"
            }
          ]
        },

        "center_panel": {
          "width": "60%",
          "component": "TimeSeriesTrendChart",
          "chart_library": "Recharts or Chart.js",

          "axes": {
            "x_axis": {
              "label": "Date/Time",
              "type": "time",
              "format": "Auto-adjusted (hours, days, weeks, months) based on time range",
              "grid": true
            },
            "y_axis": {
              "label": "Dynamic based on selected metric",
              "type": "linear",
              "domain": "Auto-adjusted based on data range",
              "grid": true
            }
          },

          "trend_lines": {
            "style": "Solid line connecting data points",
            "width": 2,
            "markers": "Visible circle markers at each data point",
            "colors": "Distinct color per asset from palette",
            "opacity": 1,
            "legend": {
              "position": "bottom",
              "interactive": true,
              "click_behavior": "Toggle asset visibility"
            }
          },

          "threshold_lines": {
            "condition": "selectedMetric === 'health_indicator'",
            "warning_threshold": {
              "value": 70,
              "color": "#F59E0B",
              "style": "dashed",
              "label": "Warning"
            },
            "critical_threshold": {
              "value": 50,
              "color": "#EF4444",
              "style": "dashed",
              "label": "Critical"
            }
          },

          "drift_detection_overlay": {
            "enabled": true,
            "detection_algorithm": "AI/rule-based drift detection",
            "visual_treatment": "Shaded region with annotation",
            "interaction": "Click region to see drift details in right panel",
            "example": "Highlight period where health dropped >10% in 7 days"
          },

          "interactions": {
            "zoom": "Mouse wheel or pinch to zoom time range",
            "pan": "Click and drag to pan along time axis",
            "tooltip": {
              "content": [
                "Date/time",
                "Metric value",
                "Asset name",
                "Movement count (if aggregated)"
              ]
            },
            "reset_view": "Reset zoom button in toolbar"
          },

          "empty_state": {
            "condition": "No data available",
            "display": "Message: 'No data available for selected metric and time range'",
            "action": "Expand time range or select different metric"
          },

          "loading_state": {
            "display": "Skeleton chart with loading spinner",
            "message": "Loading trend data..."
          }
        },

        "right_panel": {
          "width": "20%",
          "sections": [
            {
              "id": "summary_statistics",
              "label": "Summary Statistics",
              "content": [
                { "metric": "Mean", "calculation": "Average value across time range" },
                { "metric": "Median", "calculation": "Middle value" },
                { "metric": "Min", "calculation": "Minimum value with date" },
                { "metric": "Max", "calculation": "Maximum value with date" },
                { "metric": "Std Dev", "calculation": "Standard deviation" },
                { "metric": "Trend", "calculation": "Linear regression slope", "visual": "Arrow icon (up/down/flat)" }
              ],
              "display_format": "Label: Value",
              "updates": "When metric or asset selection changes"
            },
            {
              "id": "detected_drifts",
              "label": "Detected Drifts",
              "content": "List of detected performance drifts",
              "item_format": "Date range + drift description + severity",
              "example": "Jan 15-22: Health decreased 15% (Warning)",
              "click_action": "Zoom chart to drift region and highlight",
              "empty_state": "No drifts detected"
            },
            {
              "id": "anomalies",
              "label": "Anomalies",
              "content": "List of statistical outliers",
              "detection": "Values beyond 2 standard deviations from mean",
              "item_format": "Date + value + deviation",
              "click_action": "Zoom chart to anomaly",
              "empty_state": "No anomalies detected"
            },
            {
              "id": "asset_ranking",
              "label": "Asset Ranking",
              "content": "Rank assets by selected metric",
              "sort_options": ["Best to worst", "Worst to best"],
              "display_format": "Rank. Asset name - Average value",
              "example": "1. Asset A - 95%, 2. Asset B - 88%"
            }
          ]
        }
      },

      "multi_asset_comparison": {
        "overlay_display": "All selected assets' trend lines on same chart with distinct colors",
        "normalization": {
          "enabled": true,
          "toggle_position": "Left panel below aggregation selector",
          "options": [
            { "value": "none", "label": "None (raw values)" },
            { "value": "percentage", "label": "Percentage of max" },
            { "value": "zscore", "label": "Z-score normalization" }
          ],
          "default": "none",
          "use_case": "Compare assets with different scales"
        },
        "reference_baseline": {
          "enabled": true,
          "selector": "Dropdown to choose reference asset",
          "display": "Reference asset as solid line, others as dashed with +/- deviation values",
          "use_case": "Show deviation from reference/gold standard asset"
        }
      },

      "fleet_drift_detection": {
        "algorithm": "Compare each asset's trend to fleet average or reference asset",
        "trigger_conditions": [
          "Asset health drops >10% below fleet average",
          "Asset shows declining trend while fleet stable",
          "Asset value exceeds threshold for >3 consecutive data points"
        ],
        "visual_feedback": "Highlight diverging asset with warning icon in legend",
        "alert_generation": "Generate alert if drift exceeds configured threshold",
        "alert_routing": "Route to alarm system for operator notification"
      },

      "export_functionality": {
        "button_position": "Top-right toolbar",
        "formats": ["CSV", "Excel", "JSON"],
        "scope_options": [
          "Visible time range only",
          "Full dataset for selected metric and assets",
          "Include summary statistics"
        ],
        "filename_pattern": "macro_stats_[metric]_[date_range].csv"
      },

      "integration_with_time_explorer": {
        "bidirectional_sync": true,
        "behavior": "Changing time range in time explorer updates macro widget and vice versa",
        "use_case": "Correlate macro trends with specific events or maintenance activities logged in system"
      },

      "accessibility": {
        "keyboard_navigation": "Tab through controls, arrow keys within lists",
        "screen_reader": "Announce metric changes, trend descriptions, anomaly alerts",
        "chart_accessibility": "Provide data table alternative for screen readers"
      },

      "code_structure": {
        "imports": [
          "React, useState, useEffect, useMemo from 'react'",
          "Recharts components (LineChart, BarChart, Line, Bar, XAxis, YAxis, etc.)",
          "UI components from '@/components/ui'",
          "Icons from 'lucide-react'",
          "useMacroStatistics from '@/hooks/useMacroStatistics'",
          "MACRO_METRIC_DEFINITIONS from '@/constants/macroMetrics'"
        ],
        "main_component": "MacroStatisticsWidget",
        "sub_components": [
          "LeftPanel - metric, asset, time, aggregation selection",
          "CenterPanel - trend chart rendering",
          "RightPanel - statistics, drifts, anomalies, ranking",
          "DriftDetailsModal - detailed drift analysis"
        ],
        "custom_hooks": [
          "useDriftDetection - detect and annotate drifts",
          "useAnomalyDetection - detect statistical outliers",
          "useNormalization - normalize data for comparison"
        ]
      }
    },

    "component_006_map_view": {
      "component_name": "MapView",
      "file_path": "src/components/assets-analytics/MapView.tsx",

      "purpose": "Provide spatial context for asset distribution and status, synchronized with table selection",

      "props_interface": {
        "assets": "Asset[]",
        "selectedAssetIds": "string[]",
        "onSelectionChange": "(assetIds: string[]) => void",
        "onAssetClick": "(assetId: string) => void",
        "filters": "GlobalFilters"
      },

      "map_library": "Mapbox GL JS, Leaflet, or Google Maps",

      "features": {
        "asset_markers": {
          "icon": "Asset type-specific icon (PM, SIG, TC)",
          "color": "Status-based (green=OK, amber=warning, red=critical)",
          "size": "Scaled by importance or severity",
          "cluster": {
            "enabled": true,
            "zoom_threshold": "Cluster markers when zoomed out beyond threshold",
            "cluster_icon": "Circle with count badge",
            "cluster_color": "Aggregate status (worst status in cluster)",
            "click_behavior": "Zoom in to separate markers"
          }
        },

        "status_overlay": {
          "heatmap": {
            "enabled": "Optional toggle",
            "data": "Concentration of critical/warning assets",
            "color_gradient": "Green (OK) to red (critical)",
            "intensity": "Based on asset density and severity"
          },
          "boundary_highlighting": "Highlight area/station polygons with high alarm counts"
        },

        "interactions": {
          "click_marker": "Select asset (updates table selection and widgets)",
          "hover_marker": {
            "tooltip_content": [
              "Asset name",
              "Asset type",
              "Status badge",
              "Active alarm count",
              "Last activity"
            ]
          },
          "multi_select": {
            "method": "Shift+click or lasso selection tool",
            "behavior": "Select multiple assets, update table"
          },
          "zoom_controls": "Zoom in/out buttons + mouse wheel",
          "pan": "Click and drag to pan map"
        },

        "filtering": {
          "behavior": "Map respects global filters (asset type, status, etc.)",
          "visual_feedback": "Filtered-out assets hidden or greyed out on map"
        }
      },

      "synchronization_with_table": {
        "table_to_map": {
          "trigger": "Asset selected in table",
          "behavior": "Highlight corresponding marker, pan map to center on marker if out of view"
        },
        "map_to_table": {
          "trigger": "Marker selected on map",
          "behavior": "Highlight row in table, scroll table to show row if out of view"
        },
        "bidirectional": true,
        "state_sync": "Selection state shared via Redux/Zustand"
      },

      "view_toggle": {
        "component": "SegmentedControl",
        "position": "Above map/table area",
        "options": ["Table View", "Map View"],
        "default": "Table View",
        "behavior": "Toggle between rendering AssetTable or MapView component"
      },

      "layout": {
        "desktop": "Full-width map with controls overlay",
        "tablet": "Same as desktop",
        "mobile": "Full-screen map with floating controls"
      },

      "styling": {
        "container": "relative w-full h-[600px] rounded-lg overflow-hidden shadow-md",
        "controls": "absolute top-4 right-4 z-10 flex flex-col gap-2",
        "legend": "absolute bottom-4 left-4 z-10 bg-white p-3 rounded-md shadow-md",
        "tooltip": "absolute z-20 bg-gray-900 text-white p-2 rounded-md text-sm pointer-events-none"
      },

      "empty_state": {
        "condition": "No assets have location data",
        "display": "Message: 'No asset location data available'",
        "fallback": "Show table view instead"
      },

      "loading_state": {
        "display": "Map skeleton with loading spinner",
        "message": "Loading map..."
      },

      "accessibility": {
        "keyboard_navigation": "Tab to map, arrow keys to pan, +/- to zoom",
        "screen_reader": "Announce asset count, selected assets, zoom level changes",
        "alternative": "Provide table view as accessible alternative"
      },

      "code_structure": {
        "imports": [
          "React, useEffect, useRef, useState from 'react'",
          "mapboxgl from 'mapbox-gl' or Leaflet",
          "Icons from 'lucide-react'",
          "useAssetSelection from '@/hooks/useAssetSelection'"
        ],
        "map_initialization": "Initialize map on component mount with center and zoom",
        "marker_rendering": "Create marker for each asset, update on assets prop change",
        "event_handling": "Listen to marker click events, emit selection changes",
        "cleanup": "Remove map instance on component unmount"
      }
    }
  },

  "responsive_design_specifications": {
    "breakpoints": {
      "mobile": "0-767px",
      "tablet": "768px-1279px",
      "desktop": "1280px-1919px",
      "wide": "1920px+"
    },

    "layout_adjustments": {
      "mobile": {
        "global_kpi_header": "Grid 2 columns, 3 rows",
        "filter_context_bar": "Stack filters vertically, mode toggle at top",
        "asset_table": "Transform to card-based list view with key info only",
        "generic_curve_widget": {
          "layout": "Stack panels vertically (left, center, right)",
          "left_panel": "Collapsible accordion sections",
          "center_panel": "Full-width graph, reduced height",
          "right_panel": "Collapsible, default collapsed"
        },
        "macro_statistics_widget": "Same vertical stacking as curve widget",
        "map_view": "Full-screen with floating controls"
      },

      "tablet": {
        "global_kpi_header": "Grid 3 columns, 2 rows",
        "filter_context_bar": "Wrap filters to 2 rows",
        "asset_table": "Horizontal scroll enabled, sticky first column",
        "generic_curve_widget": {
          "layout": "Maintain three-panel, may reduce left/right panel width",
          "collapsible_panels": "Left and right panels collapsible to maximize graph space"
        },
        "macro_statistics_widget": "Same as generic curve widget",
        "map_view": "Full-width with sidebar controls"
      },

      "desktop": {
        "all_components": "Full desktop layout as specified in component specs"
      },

      "wide": {
        "all_components": "Maximize use of horizontal space, potentially larger graphs and more data visible"
      }
    },

    "touch_optimization": {
      "mobile_tablet": [
        "Increase touch target sizes to minimum 44x44px",
        "Add touch gestures (swipe, pinch-to-zoom) for graphs and map",
        "Use bottom sheet modals instead of centered modals for better thumb reach",
        "Sticky headers for tables with horizontal scroll"
      ]
    },

    "performance_for_mobile": [
      "Reduce initial data load (load fewer assets, paginate)",
      "Lazy load images and icons",
      "Use CSS transforms for animations (hardware accelerated)",
      "Minimize JavaScript bundle size with code splitting"
    ]
  },

  "user_interaction_flows": {
    "flow_001_basic_asset_analysis": {
      "steps": [
        "1. User lands on Assets Analytics page",
        "2. Page loads with default filters (all types, last 7 days, all statuses)",
        "3. Asset table displays filtered fleet",
        "4. User searches for specific asset in table search",
        "5. User clicks asset row to select it",
        "6. Asset selected, widgets below update to show empty state prompting movement selection",
        "7. User selects one or more movements in Generic Curve Widget left panel",
        "8. Curve graph renders with selected movement data",
        "9. User toggles data layers (voltage, current) to view metrics",
        "10. User zooms into specific region of curve for detailed inspection",
        "11. User clicks export button to download curve data as CSV"
      ]
    },

    "flow_002_multi_asset_comparison": {
      "steps": [
        "1. User applies filter to show only Point Machines",
        "2. User switches to Multi-Asset comparison mode",
        "3. User selects 3 assets from table (checkboxes)",
        "4. Asset table highlights selected rows",
        "5. Generic Curve Widget left panel shows 3 assets with movement dropdown per asset",
        "6. User selects one movement for each asset (same time period)",
        "7. User enables 'Voltage' data layer",
        "8. Common-unit enforcement greys out non-voltage layers",
        "9. Graph renders 3 voltage curves overlaid (one per asset)",
        "10. User identifies Asset B has anomalous voltage spike",
        "11. User clicks Asset B's action menu in table and selects 'View alarms'",
        "12. Navigate to Alarm Detail View for Asset B with context preserved"
      ]
    },

    "flow_003_long_term_trend_analysis": {
      "steps": [
        "1. User selects 5 similar assets from table",
        "2. User scrolls down to Macro-Statistics Widget",
        "3. User selects 'Health Indicator' metric",
        "4. User sets time range to 'Last 90 days'",
        "5. Trend chart renders showing health evolution for 5 assets",
        "6. User notices Asset C has declining health trend",
        "7. Drift detection highlights period where Asset C health dropped",
        "8. User clicks highlighted drift region",
        "9. Right panel shows drift details: 'Health decreased 15% in 7 days starting March 10'",
        "10. User clicks Asset C in table to view detailed movement curves",
        "11. User compares Asset C recent movements to reference curve from before drift",
        "12. User identifies increased current draw as likely cause",
        "13. User adds annotation or triggers maintenance work order (if integrated)"
      ]
    },

    "flow_004_threshold_management": {
      "steps": [
        "1. User filters to show only Signals",
        "2. User selects a Signal asset",
        "3. User selects a recent movement",
        "4. Generic Curve Widget renders voltage curve",
        "5. User toggles 'Thresholds' layer to visible",
        "6. Upper and lower threshold lines appear on graph",
        "7. User double-clicks upper threshold line to edit",
        "8. Inline input field appears with current value",
        "9. User enters new threshold value and saves",
        "10. Threshold line updates immediately on graph",
        "11. Backend API called to save new threshold",
        "12. Confirmation toast: 'Threshold updated successfully'",
        "13. Audit log records user, timestamp, old/new values"
      ]
    },

    "flow_005_navigation_from_map": {
      "steps": [
        "1. User viewing Map View (separate page or within Assets Analytics)",
        "2. User sees cluster of red (critical) markers in specific area",
        "3. User zooms in to separate markers",
        "4. User clicks marker for Asset X",
        "5. Context menu appears: 'View Details', 'View Analytics'",
        "6. User clicks 'View Analytics'",
        "7. Navigate to Assets Analytics page",
        "8. URL includes assetId parameter",
        "9. Page loads with Asset X pre-selected in table",
        "10. Widgets auto-populate with Asset X data",
        "11. User continues analysis from this context"
      ]
    },

    "flow_006_export_workflow": {
      "steps": [
        "1. User has selected 2 assets with 3 movements each in Single-Asset mode (or appropriate multi-asset setup)",
        "2. User has enabled voltage and current layers",
        "3. User clicks Export button in Generic Curve Widget toolbar",
        "4. Export configuration modal opens",
        "5. User selects format: Excel",
        "6. User selects scope: All selected movements",
        "7. User checks 'Include metadata' option",
        "8. User clicks Download button",
        "9. Excel file generated with sheets: 'Movement Data', 'Asset Metadata', 'Thresholds'",
        "10. File downloads to user's device: 'asset_X_movements_2024-03-15.xlsx'",
        "11. Export event logged for audit trail"
      ]
    }
  },

  "state_persistence_and_url_management": {
    "url_parameters": {
      "assetId": "Pre-select asset(s) by ID",
      "mode": "Set comparison mode ('single' or 'multi')",
      "timeRange": "Set time range filter",
      "filters": "Encode filter state",
      "view": "Set initial view ('table' or 'map')",
      "metrics": "Pre-enable specific metrics in curve widget"
    },

    "example_urls": [
      "/assets-analytics?assetId=PM12345&mode=single&timeRange=7d",
      "/assets-analytics?assetId=SIG001,SIG002,SIG003&mode=multi&metrics=voltage",
      "/assets-analytics?filters=type:PM,status:critical&view=map"
    ],

    "local_storage_persistence": {
      "user_preferences": {
        "table_column_visibility": "Persist which columns user has hidden",
        "table_column_order": "Persist user's custom column order",
        "default_comparison_mode": "Remember user's preferred mode",
        "chart_colors": "Persist custom color selections",
        "default_time_range": "Remember preferred time range"
      },
      "storage_key_pattern": "assets_analytics_[userId]_[preferenceType]"
    },

    "session_storage": {
      "navigation_context": "Store originating page/view for back navigation",
      "filter_state": "Temporarily store filter state during navigation",
      "scroll_position": "Restore scroll position when returning to page"
    }
  },

  "error_handling_and_edge_cases": {
    "api_errors": {
      "network_error": {
        "display": "Toast notification: 'Network error. Please check your connection and try again.'",
        "action": "Retry button",
        "logging": "Log error details to monitoring service"
      },
      "authorization_error": {
        "display": "Toast notification: 'You do not have permission to access this resource.'",
        "action": "Redirect to login or display contact admin message"
      },
      "data_not_found": {
        "display": "Empty state with message: 'No data found for selected asset/movement.'",
        "action": "Clear selection or choose different asset"
      },
      "server_error": {
        "display": "Error message: 'Server error occurred. Please try again later.'",
        "action": "Retry button, fallback to cached data if available"
      }
    },

    "edge_cases": {
      "no_assets_in_system": {
        "condition": "User has no accessible assets",
        "display": "Empty state: 'No assets available. Contact your administrator.'",
        "action": "Provide support contact link"
      },
      "asset_with_no_movements": {
        "condition": "Selected asset has no movement history",
        "display": "Empty state in curve widget: 'No movements recorded for this asset.'",
        "action": "Suggest expanding time range or checking asset status"
      },
      "corrupted_movement_data": {
        "condition": "Movement data fails validation",
        "display": "Error badge on movement in list: 'Data corrupted'",
        "action": "Skip rendering, log error, notify user"
      },
      "browser_compatibility": {
        "condition": "User on unsupported browser (e.g., IE11)",
        "display": "Banner: 'This application works best on modern browsers. Please upgrade to Chrome, Firefox, or Edge.'",
        "action": "Provide browser download links"
      },
      "viewport_too_small": {
        "condition": "Viewport width < 360px",
        "display": "Warning banner: 'Screen size too small for optimal experience. Some features may be limited.'",
        "behavior": "Graceful degradation to minimal mobile view"
      },
      "too_many_selections": {
        "condition": "User selects 20+ movements in single-asset mode",
        "display": "Warning modal: 'Selecting too many movements may impact performance. Recommended maximum is 8.'",
        "action": "Allow user to proceed or cancel"
      }
    }
  },

  "security_and_permissions": {
    "authentication": {
      "required": true,
      "method": "SSO integration or token-based auth",
      "token_storage": "HttpOnly cookie or secure localStorage",
      "token_refresh": "Silent refresh before expiration"
    },

    "authorization": {
      "asset_access": "User can only view assets they have permission for",
      "movement_data": "User must have read permission for movement data",
      "threshold_editing": "Restricted to users with 'edit_thresholds' permission",
      "data_export": "May be restricted based on data classification",
      "admin_features": "System configuration reserved for admin role"
    },

    "data_protection": {
      "pii_handling": "Ensure no PII in logs or analytics",
      "data_encryption": "Use HTTPS for all API calls",
      "audit_logging": "Log all data access, exports, and threshold edits with user ID and timestamp"
    },

    "rate_limiting": {
      "api_calls": "Implement rate limiting to prevent abuse",
      "export_limit": "Limit number of exports per user per time period"
    }
  },

  "testing_strategy": {
    "unit_tests": {
      "coverage_target": "80%+",
      "focus_areas": [
        "State management logic (Redux slices/Zustand stores)",
        "Data transformation utilities",
        "Greying-out rule engine",
        "Chart data formatting",
        "Validation functions"
      ],
      "tools": "Jest, React Testing Library"
    },

    "component_tests": {
      "test_scenarios": [
        "KPI cards render correct values",
        "Filter bar applies filters correctly",
        "Asset table selection works in single and multi mode",
        "Curve widget renders correct curves based on selection",
        "Macro widget displays trends correctly",
        "Greying-out logic applied correctly"
      ],
      "tools": "React Testing Library, Storybook for visual testing"
    },

    "integration_tests": {
      "test_flows": [
        "Asset selection → movement selection → curve rendering",
        "Mode switch → UI reorganization → selection validation",
        "Filter change → table update → widget update",
        "Export workflow end-to-end"
      ],
      "tools": "Cypress or Playwright"
    },

    "e2e_tests": {
      "critical_paths": [
        "User login → navigate to Assets Analytics → select asset → view curves → export data",
        "Multi-asset comparison workflow",
        "Threshold editing workflow",
        "Navigation from map to analytics page"
      ],
      "tools": "Cypress or Playwright with visual regression testing"
    },

    "performance_tests": {
      "scenarios": [
        "Load page with 1000 assets in table",
        "Render 8 curves simultaneously",
        "Apply multiple filters rapidly",
        "Export large dataset (10,000 data points)"
      ],
      "metrics": [
        "Page load time < 2s",
        "Table render time < 2s",
        "Widget update time < 500ms",
        "Scroll FPS = 60"
      ],
      "tools": "Lighthouse, WebPageTest, custom performance monitoring"
    },

    "accessibility_tests": {
      "automated": "Run axe-core or WAVE on all pages",
      "manual": [
        "Keyboard-only navigation test",
        "Screen reader test (NVDA, JAWS, VoiceOver)",
        "Color contrast verification",
        "Focus management verification"
      ]
    }
  },

  "deployment_and_devops": {
    "build_process": {
      "build_tool": "Vite or Next.js",
      "typescript_compilation": "Strict mode enabled",
      "bundling": "Code splitting by route and component",
      "minification": "Terser for JS, cssnano for CSS",
      "source_maps": "Generated for production debugging"
    },

    "environment_configuration": {
      "environments": ["Development", "Staging", "Production"],
      "environment_variables": [
        "API_BASE_URL",
        "AUTH_ENDPOINT",
        "MAP_API_KEY",
        "FEATURE_FLAGS",
        "LOG_LEVEL"
      ],
      "config_management": ".env files with environment-specific values"
    },

    "ci_cd_pipeline": {
      "version_control": "Git with feature branch workflow",
      "ci_tool": "GitHub Actions, GitLab CI, or Jenkins",
      "pipeline_steps": [
        "Code checkout",
        "Install dependencies",
        "Run linters (ESLint, Prettier)",
        "Run type checking (TypeScript)",
        "Run unit tests",
        "Run integration tests",
        "Build application",
        "Run E2E tests on build",
        "Deploy to environment",
        "Run smoke tests"
      ],
      "deployment_strategy": "Blue-green or rolling deployment",
      "rollback_plan": "Automated rollback on failed health checks"
    },

    "monitoring_and_observability": {
      "error_tracking": "Sentry or similar for JavaScript error tracking",
      "performance_monitoring": "Application performance monitoring (APM) tool",
      "user_analytics": "Track feature usage, user flows, conversion funnels",
      "logging": {
        "client_side": "Log critical errors to backend logging service",
        "server_side": "Structured logging with correlation IDs",
        "log_levels": "DEBUG, INFO, WARN, ERROR"
      },
      "dashboards": "Grafana or similar for real-time monitoring dashboards",
      "alerts": "Configure alerts for error rate spikes, performance degradation, downtime"
    },

    "feature_flags": {
      "tool": "LaunchDarkly, Flagsmith, or custom implementation",
      "use_cases": [
        "Gradual rollout of new features",
        "A/B testing of UI variations",
        "Emergency kill switch for problematic features",
        "User-segment-specific features"
      ]
    }
  },

  "documentation_requirements": {
    "code_documentation": {
      "inline_comments": "Document complex logic, algorithms, workarounds",
      "jsdoc_comments": "All public functions, components, and types",
      "readme_files": "README.md in each major directory explaining purpose and structure"
    },

    "user_documentation": {
      "user_guide": "Comprehensive guide covering all features and workflows",
      "video_tutorials": "Screencasts demonstrating key workflows",
      "tooltips": "Contextual help tooltips throughout interface",
      "faq": "Frequently asked questions and troubleshooting"
    },

    "developer_documentation": {
      "architecture_doc": "High-level system architecture and design decisions",
      "api_documentation": "API endpoints, request/response formats, authentication",
      "component_library": "Storybook or similar for component documentation",
      "setup_guide": "Local development setup instructions",
      "contribution_guide": "Guidelines for contributing code, code style, PR process"
    }
  },

  "future_enhancements": {
    "phase_2_features": [
      {
        "feature": "AI-Powered Insights Panel",
        "description": "Suggest maintenance actions based on detected patterns",
        "examples": [
          "Recommend maintenance for assets with declining health",
          "Predict failures before they occur",
          "Suggest optimal maintenance schedules"
        ]
      },
      {
        "feature": "Custom Dashboards",
        "description": "Allow users to create and save custom dashboard layouts",
        "capabilities": [
          "Drag-and-drop widget arrangement",
          "Save multiple named layouts",
          "Share layouts with team members"
        ]
      },
      {
        "feature": "Collaborative Annotations",
        "description": "Enable team collaboration on diagnostics",
        "capabilities": [
          "Add annotations to specific points on curves",
          "Comment threads on anomalies",
          "Share analysis views via link",
          "@mention team members"
        ]
      },
      {
        "feature": "Mobile App",
        "description": "Dedicated mobile app for field technicians",
        "features": [
          "View critical asset status",
          "Receive push notifications for alarms",
          "Quick data entry for maintenance logs",
          "Offline mode with sync"
        ]
      },
      {
        "feature": "Predictive Analytics",
        "description": "Integrate ML models for predictive maintenance",
        "visualization": [
          "Show predicted health trajectory",
          "Forecast when maintenance will be needed",
          "Confidence intervals on predictions"
        ]
      },
      {
        "feature": "Advanced Filtering",
        "description": "Complex multi-condition filters with save/share",
        "capabilities": [
          "Boolean logic filters (AND/OR/NOT)",
          "Save filter presets",
          "Share filter configurations with team"
        ]
      }
    ]
  },

  "acceptance_criteria": {
    "functional": [
      "✓ Page loads successfully with 1000 assets in table within 2 seconds",
      "✓ Asset table supports search, sort, filter, and multi-select for large datasets",
      "✓ Single-asset mode allows multi-movement selection and comparison",
      "✓ Multi-asset mode enforces one movement per asset and common-unit comparison",
      "✓ Mode switching triggers UI reorganization and greying-out logic correctly",
      "✓ Generic Curve Widget renders all supported metrics (voltage, current, position, RMS, health, reconstruction error) correctly",
      "✓ Data typing system adapts rendering for negative RMS values for Track Circuits",
      "✓ Thresholds display and edit correctly for Signals",
      "✓ Reference curve overlay works correctly",
      "✓ Macro-Statistics Widget displays time-series trends correctly",
      "✓ Health Indicator calculated and displayed correctly in all contexts",
      "✓ Drift detection highlights anomalies and declining trends",
      "✓ Map view synchronizes with table selection bidirectionally",
      "✓ Export functionality generates correct files in CSV, Excel, and JSON formats",
      "✓ Multi-path navigation (from map, alarms, cards) works with context preservation",
      "✓ URL parameters correctly encode and restore page state",
      "✓ User preferences persist across sessions"
    ],

    "non_functional": [
      "✓ Page responsive across mobile (375px), tablet (768px), desktop (1280px), and wide (1920px) viewports",
      "✓ All interactive elements keyboard accessible",
      "✓ WCAG 2.1 AA accessibility compliance verified",
      "✓ Page load performance meets targets (< 2s)",
      "✓ Table virtualization maintains 60fps scrolling with 1000+ rows",
      "✓ Chart rendering smooth with 8 simultaneous curves",
      "✓ Filter application responds within 200ms",
      "✓ No console errors in production build",
      "✓ TypeScript strict mode enabled with no type errors",
      "✓ Unit test coverage > 80%",
      "✓ E2E tests cover all critical user flows",
      "✓ Security audit passed (no critical vulnerabilities)",
      "✓ Cross-browser compatibility verified (Chrome, Firefox, Safari, Edge)"
    ],

    "ux_quality": [
      "✓ Greyed-out states clearly communicate why options unavailable",
      "✓ Loading states provide clear feedback during data fetching",
      "✓ Error messages are clear and actionable",
      "✓ Empty states guide user to next action",
      "✓ Visual hierarchy clear and consistent",
      "✓ Color usage semantic and accessible",
      "✓ Animations smooth and purposeful (not distracting)",
      "✓ Responsive layout maintains usability on all devices",
      "✓ User can complete critical workflows without confusion",
      "✓ Tooltips and help text provide sufficient guidance"
    ]
  },

  "ai_generation_instructions": {
    "target_ai_systems": [
      "Lovable",
      "v0.dev",
      "Bolt.new",
      "Cursor AI",
      "GitHub Copilot Workspace",
      "GPT Engineer"
    ],

    "generation_approach": {
      "step_1": "Generate project scaffold with folder structure, package.json, tsconfig.json",
      "step_2": "Generate TypeScript type definitions for all entities (Asset, Movement, Metric, etc.)",
      "step_3": "Generate constants (asset types, metric types, colors, thresholds)",
      "step_4": "Generate utility functions (data typing, greying logic, chart helpers)",
      "step_5": "Generate state management (Redux slices or Zustand stores)",
      "step_6": "Generate custom hooks (useAssetSelection, useComparisonMode, useMovementData, useGreyingRules)",
      "step_7": "Generate shared UI components (KPICard, StatusBadge, MetricToggle, ExportButton)",
      "step_8": "Generate page-specific components in order: GlobalKPIHeader → FilterContextBar → AssetTable → GenericCurveWidget → MacroStatisticsWidget → MapView",
      "step_9": "Generate main page component that orchestrates all widgets",
      "step_10": "Generate API service layer with mock data or real endpoints",
      "step_11": "Generate tests (unit tests for critical logic, component tests for key components)",
      "step_12": "Generate documentation (README, component docs, user guide outline)"
    },

    "code_quality_requirements": [
      "Use TypeScript with strict mode",
      "Follow functional component pattern with hooks",
      "Implement proper error boundaries",
      "Use memoization (useMemo, useCallback) for performance",
      "Implement loading and error states for all async operations",
      "Use semantic HTML5 elements",
      "Ensure accessibility (ARIA labels, keyboard navigation)",
      "Follow consistent naming conventions (camelCase for variables, PascalCase for components)",
      "Keep components focused and single-purpose",
      "Extract reusable logic into custom hooks",
      "Document complex logic with comments",
      "Use descriptive variable and function names"
    ],

    "styling_requirements": [
      "Use Tailwind CSS for styling",
      "Define custom design tokens for colors, spacing, typography",
      "Implement dark mode support",
      "Ensure responsive design at all breakpoints",
      "Use consistent spacing scale (4px, 8px, 16px, 24px, 32px)",
      "Follow color semantics (green=success, red=danger, amber=warning, blue=info)",
      "Maintain sufficient color contrast for accessibility",
      "Use CSS transitions for smooth state changes",
      "Avoid inline styles; use Tailwind classes or CSS modules"
    ],

    "performance_requirements": [
      "Implement code splitting by route",
      "Lazy load heavy components (charts, map)",
      "Use React.memo for expensive components",
      "Implement virtualization for large lists (TanStack Virtual)",
      "Debounce expensive operations (search, filter)",
      "Optimize bundle size (analyze with webpack-bundle-analyzer)",
      "Use CDN for static assets",
      "Implement service worker for offline capability (optional)",
      "Minimize re-renders with proper dependency arrays"
    ],

    "testing_requirements": [
      "Generate unit tests for all utility functions",
      "Generate component tests for all major components",
      "Ensure tests cover happy path, error cases, and edge cases",
      "Use React Testing Library best practices (query by role, not implementation details)",
      "Mock API calls in tests",
      "Test accessibility with jest-axe",
      "Aim for >80% code coverage"
    ],

    "output_format": [
      "Generate complete, runnable code files",
      "Include proper imports and exports",
      "Add inline comments for complex logic",
      "Generate README with setup instructions",
      "Generate package.json with all dependencies",
      "Generate .env.example with required environment variables",
      "Organize code by feature/component in clean folder structure",
      "Ensure all generated code follows ESLint and Prettier rules"
    ]
  },

  "prompt_examples_for_ai": {
    "example_1_generate_asset_table": {
      "prompt": "Generate a React TypeScript component called AssetTable that:\n- Uses TanStack Table v8 with virtualization\n- Displays 11 columns as specified in component_003_asset_table\n- Implements single-select mode (radio) and multi-select mode (checkbox) based on comparisonMode prop\n- Implements greying-out logic based on greyedOutAssetIds prop\n- Includes column filtering, sorting, and global search\n- Styled with Tailwind CSS\n- Fully accessible with keyboard navigation\n- Includes loading and empty states",
      "expected_output": "Complete AssetTable.tsx file with TypeScript, proper prop types, all features implemented, styled with Tailwind, and accessible"
    },

    "example_2_generate_curve_widget": {
      "prompt": "Generate a React TypeScript component called GenericCurveWidget that:\n- Implements three-panel layout (left 20%, center 60%, right 20%)\n- Left panel has asset selector, movement selector (adapts to single/multi mode), data layer toggles, and reference curve controls\n- Center panel renders multi-line chart using Recharts with voltage, current, position, RMS, health indicator, and reconstruction error support\n- Right panel shows asset info, movement info, health KPIs, alerts, and drift insights\n- Implements mode-aware behaviors as specified in component_004_generic_curve_widget\n- Implements greying-out rules for metrics based on comparison mode and asset type\n- Styled with Tailwind CSS\n- Fully responsive\n- Includes configuration modal for threshold editing and export",
      "expected_output": "Complete GenericCurveWidget.tsx with all sub-components (LeftPanel, CenterPanel, RightPanel, ConfigurationModal), TypeScript types, Recharts integration, full feature implementation"
    },

    "example_3_generate_state_management": {
      "prompt": "Generate Redux Toolkit state management setup for Assets Analytics page including:\n- globalFiltersSlice (assetType, timeRange, status, areaStation, alarmSeverity filters)\n- assetSelectionSlice (selectedAssetIds, comparisonMode)\n- movementSelectionSlice (single mode and multi mode structures)\n- dataLayersSlice (enabledMetrics, thresholdVisible, reconstructionErrorMode, referenceCurveEnabled)\n- macroWidgetSlice (selectedMetric, timeRange, aggregationLevel)\n- userPreferencesSlice (tableColumnVisibility, tableColumnOrder, chartColors, defaultComparisonMode)\n- Include TypeScript types for all state\n- Include selectors for derived state (filteredAssets, availableMetrics, greyedOutAssets, greyedOutMetrics)\n- Set up store configuration with persistence middleware for userPreferences",
      "expected_output": "Complete Redux setup with slices, store.ts, TypeScript types, selectors, and persistence configuration"
    },

    "example_4_generate_greying_logic": {
      "prompt": "Generate a TypeScript utility module called greyingLogic.ts that:\n- Exports function computeGreyedOutAssets(assets, selectedAssetIds, comparisonMode) that returns array of asset IDs that should be greyed out\n- Exports function computeGreyedOutMetrics(enabledMetrics, selectedAssets, comparisonMode, assetTypes) that returns array of metric IDs that should be greyed out\n- Exports function computeGreyedOutMovements(movements, selectedMovementIds, comparisonMode, assetId) that returns array of movement IDs that should be greyed out\n- Implements all greying-out rules specified in the specification\n- Includes comprehensive JSDoc comments\n- Includes unit tests",
      "expected_output": "greyingLogic.ts with all functions, TypeScript types, JSDoc comments, and greyingLogic.test.ts with comprehensive test coverage"
    },

    "example_5_generate_main_page": {
      "prompt": "Generate the main Assets Analytics page component (AssetsAnalyticsPage.tsx) that:\n- Orchestrates all widgets (GlobalKPIHeader, FilterContextBar, AssetTable, GenericCurveWidget, MacroStatisticsWidget, optional MapView)\n- Connects to Redux store for state management\n- Implements URL parameter parsing and state restoration on mount\n- Implements state persistence to URL on state changes\n- Handles loading states for initial data fetch\n- Implements error boundaries\n- Fully responsive layout\n- Styled with Tailwind CSS",
      "expected_output": "Complete AssetsAnalyticsPage.tsx that ties all components together with proper state management, URL sync, and responsive layout"
    }
  }
}
```

---

## HOW TO USE THIS PROMPT

This mega JSON prompt is designed to be fed directly to AI code generation systems like **Lovable**, **v0**, **Bolt**, **Cursor**, or **GPT Engineer**. 

### Recommended Approach:

1. **Feed the entire JSON** to the AI system
2. **Request generation in phases** following the `ai_generation_instructions.generation_approach`
3. **Start with scaffolding** (types, constants, utilities)
4. **Progress to state management** and hooks
5. **Build components incrementally** (shared → page-specific)
6. **Integrate and test** each component as it's generated

### Example Prompts to AI:

**Phase 1:**
```
Using the provided mega JSON specification, generate the complete project scaffold including:
- Folder structure as specified
- package.json with all required dependencies
- tsconfig.json with strict mode
- All TypeScript type definitions from the "types" section
- All constants from the "constants" section
```

**Phase 2:**
```
Using the provided specification, generate all custom hooks:
- useAssetSelection
- useComparisonMode  
- useMovementData
- useGreyingRules
Include full TypeScript types and comprehensive JSDoc comments.
```

**Phase 3:**
```
Generate the AssetTable component following the complete specification in component_003_asset_table.
Ensure it includes:
- TanStack Table v8 with virtualization
- All 11 columns with proper rendering
- Single/multi select modes
- Greying-out logic
- Column filtering, sorting, search
- Tailwind CSS styling
- Full accessibility
- Loading and empty states
```

Continue this incremental approach through all components.

---

This specification contains **EVERY DETAIL** needed to build the complete Assets Analytics page from scratch. It's production-ready, comprehensive, and AI-optimized.

  

Asset analytics page:


import React from 'react';
import { motion } from 'motion/react';
import { Icon } from '../Icon';


interface AssetLocation {
 id: string;
 name: string;
 x: number;
 y: number;
 status: 'OK' | 'Warning' | 'Critical';
}


const MOCK_LOCATIONS: AssetLocation[] = [
 { id: 'RBC_01', name: 'RBC_01', x: 200, y: 150, status: 'OK' },
 { id: 'RBC_02', name: 'RBC_02', x: 450, y: 180, status: 'OK' },
 { id: 'RBC_03', name: 'RBC_03', x: 700, y: 120, status: 'Critical' },
 { id: 'NTG_01', name: 'NTG_01', x: 300, y: 300, status: 'OK' },
 { id: 'NTG_02', name: 'NTG_02', x: 600, y: 280, status: 'Warning' },
 { id: 'GEST_01', name: 'GEST_01', x: 150, y: 250, status: 'OK' },
];


interface AssetMapViewProps {
 selectedAssets: string[];
 onToggleAsset: (id: string) => void;
}


export const AssetMapView: React.FC<AssetMapViewProps> = ({ selectedAssets, onToggleAsset }) => {
 return (
   <div className="h-[400px] bg-[#151B2B]/40 backdrop-blur-md rounded-2xl border border-white/5 shadow-xl relative overflow-hidden group">
     {/* Schematic Background */}
     <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
       <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
         <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
       </pattern>
       <rect width="100%" height="100%" fill="url(#grid)" />
      
       {/* Schematic Tracks */}
       <path d="M 50 150 L 900 150" stroke="white" strokeWidth="2" strokeDasharray="10 5" />
       <path d="M 50 280 L 900 280" stroke="white" strokeWidth="2" strokeDasharray="10 5" />
       <path d="M 300 150 L 400 280" stroke="white" strokeWidth="1" strokeDasharray="5 5" />
       <path d="M 600 280 L 700 150" stroke="white" strokeWidth="1" strokeDasharray="5 5" />
     </svg>


     {/* Asset Markers */}
     <div className="absolute inset-0">
       {MOCK_LOCATIONS.map((asset) => {
         const isSelected = selectedAssets.includes(asset.id);
         const statusColor = asset.status === 'Critical' ? 'bg-red-500' : asset.status === 'Warning' ? 'bg-yellow-500' : 'bg-green-500';
        
         return (
           <motion.div
             key={asset.id}
             initial={{ scale: 0, opacity: 0 }}
             animate={{ scale: 1, opacity: 1 }}
             whileHover={{ scale: 1.2, zIndex: 20 }}
             className="absolute cursor-pointer group/marker"
             style={{ left: `${(asset.x / 950) * 100}%`, top: `${(asset.y / 400) * 100}%` }}
             onClick={() => onToggleAsset(asset.id)}
           >
             <div className="relative">
               {/* Selection Ring */}
               {isSelected && (
                 <motion.div
                   layoutId={`selection-${asset.id}`}
                   className="absolute -inset-3 border-2 border-indigo-500 rounded-full animate-pulse"
                 />
               )}
              
               {/* Marker Dot */}
               <div className={`w-4 h-4 rounded-full ${statusColor} border-2 border-[#151B2B] shadow-lg relative z-10`} />
              
               {/* Label */}
               <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 opacity-0 group-hover/marker:opacity-100 transition-opacity pointer-events-none z-30">
                 <div className="bg-[#0B101B] border border-white/10 rounded-lg px-2 py-1 shadow-2xl whitespace-nowrap">
                   <span className="text-[10px] font-black text-white uppercase tracking-widest">{asset.name}</span>
                   <div className="text-[8px] font-bold text-white/40 uppercase tracking-tighter">{asset.status}</div>
                 </div>
               </div>


               {/* Pulse for Critical */}
               {asset.status === 'Critical' && (
                 <div className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-40" />
               )}
             </div>
           </motion.div>
         );
       })}
     </div>


     {/* Map Controls */}
     <div className="absolute bottom-4 right-4 flex flex-col gap-2">
       <button className="p-2 bg-[#0B101B]/80 border border-white/10 rounded-xl text-white/40 hover:text-white transition-colors">
         <Icon name="plus" className="w-3.5 h-3.5" />
       </button>
       <button className="p-2 bg-[#0B101B]/80 border border-white/10 rounded-xl text-white/40 hover:text-white transition-colors">
         <Icon name="minus" className="w-3.5 h-3.5" />
       </button>
       <button className="p-2 bg-[#0B101B]/80 border border-white/10 rounded-xl text-white/40 hover:text-white transition-colors">
         <Icon name="location-crosshairs" className="w-3.5 h-3.5" />
       </button>
     </div>


     {/* Legend */}
     <div className="absolute top-4 left-4 bg-[#0B101B]/60 backdrop-blur-md border border-white/10 rounded-xl p-3 flex flex-col gap-2">
       <div className="flex items-center gap-2">
         <div className="w-2 h-2 rounded-full bg-green-500" />
         <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">Nominal</span>
       </div>
       <div className="flex items-center gap-2">
         <div className="w-2 h-2 rounded-full bg-yellow-500" />
         <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">Warning</span>
       </div>
       <div className="flex items-center gap-2">
         <div className="w-2 h-2 rounded-full bg-red-500" />
         <span className="text-[8px] font-black text-white/60 uppercase tracking-widest">Critical</span>
       </div>
     </div>
   </div>
 );
};







import React, { useState, useMemo } from 'react';
import { Icon } from '../Icon';
import { motion, AnimatePresence } from 'motion/react';


interface AssetRow {
 id: string;
 name: string;
 type: string;
 zone: string;
 status: 'OK' | 'Warning' | 'Critical';
 health: number;
 lastActivity: string;
 technicalInfo: string;
 rNumber: string;
 alarmCount: number;
}


const MOCK_ASSETS: AssetRow[] = [
 { id: 'RBC_01', name: 'RBC_01', type: 'Point Machine', zone: 'Zone A', status: 'OK', health: 98, lastActivity: '2 mins ago', technicalInfo: 'IP: 192.168.1.10', rNumber: 'R-10293', alarmCount: 0 },
 { id: 'RBC_02', name: 'RBC_02', type: 'Point Machine', zone: 'Zone A', status: 'OK', health: 95, lastActivity: '5 mins ago', technicalInfo: 'IP: 192.168.1.11', rNumber: 'R-10294', alarmCount: 0 },
 { id: 'RBC_03', name: 'RBC_03', type: 'Point Machine', zone: 'Zone B', status: 'Critical', health: 64, lastActivity: 'Now', technicalInfo: 'IP: 192.168.1.12', rNumber: 'R-10295', alarmCount: 3 },
 { id: 'NTG_01', name: 'NTG_01', type: 'Signal', zone: 'Zone B', status: 'OK', health: 99, lastActivity: '10 mins ago', technicalInfo: 'IP: 192.168.1.20', rNumber: 'R-20391', alarmCount: 0 },
 { id: 'NTG_02', name: 'NTG_02', type: 'Signal', zone: 'Zone C', status: 'Warning', health: 82, lastActivity: '1 hour ago', technicalInfo: 'IP: 192.168.1.21', rNumber: 'R-20392', alarmCount: 1 },
 { id: 'GEST_01', name: 'GEST_01', type: 'Track Circuit', zone: 'Zone C', status: 'OK', health: 91, lastActivity: '30 mins ago', technicalInfo: 'IP: 192.168.1.30', rNumber: 'R-30485', alarmCount: 0 },
 // Add more for virtualization simulation
 ...Array.from({ length: 20 }, (_, i) => ({
   id: `ASSET_${i + 10}`,
   name: `Asset ${i + 10}`,
   type: i % 3 === 0 ? 'Point Machine' : i % 3 === 1 ? 'Signal' : 'Track Circuit',
   zone: `Zone ${String.fromCharCode(65 + (i % 3))}`,
   status: i % 5 === 0 ? 'Warning' : 'OK',
   health: 85 + Math.floor(Math.random() * 15),
   lastActivity: `${i + 5} mins ago`,
   technicalInfo: `IP: 192.168.1.${i + 40}`,
   rNumber: `R-${40000 + i}`,
   alarmCount: i % 7 === 0 ? 2 : 0
 })) as AssetRow[]
];


interface AssetTableAnalyticsProps {
 selectedAssets: string[];
 onToggleAsset: (id: string) => void;
 onSelectAll: (ids: string[]) => void;
 comparisonMode: 'single' | 'multi';
 onAnalyticsClick?: (id: string) => void;
 onOverviewClick?: (id: string) => void;
 onLocateOnMap?: (id: string) => void;
}


export const AssetTableAnalytics: React.FC<AssetTableAnalyticsProps> = ({
 selectedAssets,
 onToggleAsset,
 onSelectAll,
 comparisonMode,
 onAnalyticsClick,
 onOverviewClick,
 onLocateOnMap
}) => {
 const [search, setSearch] = useState('');
 const [sortConfig, setSortConfig] = useState<{ key: keyof AssetRow; direction: 'asc' | 'desc' } | null>(null);
 const [openMenuId, setOpenMenuId] = useState<string | null>(null);


 const filteredAssets = useMemo(() => {
   let result = MOCK_ASSETS.filter(a =>
     a.name.toLowerCase().includes(search.toLowerCase()) ||
     a.id.toLowerCase().includes(search.toLowerCase()) ||
     a.type.toLowerCase().includes(search.toLowerCase())
   );


   if (sortConfig) {
     result.sort((a, b) => {
       if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
       if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
       return 0;
     });
   }
   return result;
 }, [search, sortConfig]);


 const handleSort = (key: keyof AssetRow) => {
   setSortConfig(prev => ({
     key,
     direction: prev?.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
   }));
 };


 const isAllSelected = filteredAssets.length > 0 && filteredAssets.every(a => selectedAssets.includes(a.id));


 return (
   <div className="flex flex-col h-full bg-[#151B2B]/40 backdrop-blur-md rounded-2xl border border-white/5 shadow-xl overflow-hidden">
     {/* Table Header / Search */}
     <div className="p-4 border-b border-white/5 flex items-center justify-between bg-[#0B101B]/30">
       <div className="relative w-72">
         <Icon name="magnifying-glass" className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/20" />
         <input
           type="text"
           placeholder="Search assets by ID, name or type..."
           value={search}
           onChange={(e) => setSearch(e.target.value)}
           className="w-full bg-[#0B101B] border border-white/5 rounded-xl pl-9 pr-4 py-2 text-[11px] font-black text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
         />
       </div>
       <div className="flex items-center gap-3">
         <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">
           {selectedAssets.length} Selected
         </span>
         <button
           onClick={() => onSelectAll(isAllSelected ? [] : filteredAssets.map(a => a.id))}
           className="text-[10px] font-black text-indigo-400 hover:text-indigo-300 transition-colors uppercase tracking-widest"
         >
           {isAllSelected ? 'Deselect All' : 'Select All Filtered'}
         </button>
       </div>
     </div>


     {/* Table Content */}
     <div className="flex-1 overflow-y-auto custom-scrollbar">
       <table className="w-full text-left border-collapse">
         <thead className="sticky top-0 bg-[#151B2B] z-10">
           <tr className="border-b border-white/5">
             <th className="px-6 py-3 w-12">
               <div
                 className={`w-4 h-4 rounded border flex items-center justify-center cursor-pointer transition-all ${isAllSelected ? 'bg-indigo-600 border-indigo-600' : 'border-white/20 hover:border-white/40'}`}
                 onClick={() => onSelectAll(isAllSelected ? [] : filteredAssets.map(a => a.id))}
               >
                 {isAllSelected && <Icon name="check" className="w-2.5 h-2.5 text-white" />}
               </div>
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('id')}>
               Asset ID / Name {sortConfig?.key === 'id' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('type')}>
               Type {sortConfig?.key === 'type' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('zone')}>
               Zone / Location
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('rNumber')}>
               R Number
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('status')}>
               Status
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('alarmCount')}>
               Alarms
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest cursor-pointer hover:text-white transition-colors" onClick={() => handleSort('health')}>
               Health Indicator
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest">
               Last Activity
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest">
               Technical Info
             </th>
             <th className="px-6 py-3 text-[9px] font-black text-white/30 uppercase tracking-widest text-right">
               Actions
             </th>
           </tr>
         </thead>
         <tbody className="text-[11px] font-bold">
           {filteredAssets.map((asset) => {
             const isSelected = selectedAssets.includes(asset.id);
             const isGreyedOut = comparisonMode === 'single' && selectedAssets.length > 0 && !isSelected;
            
             return (
               <tr
                 key={asset.id}
                 className={`border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer group ${isSelected ? 'bg-indigo-500/5' : ''} ${isGreyedOut ? 'opacity-30 grayscale-[0.5]' : ''}`}
                 onClick={() => onToggleAsset(asset.id)}
               >
                 <td className="px-6 py-3">
                   <div className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${isSelected ? 'bg-indigo-600 border-indigo-600' : 'border-white/20 group-hover:border-white/40'}`}>
                     {isSelected && <Icon name="check" className="w-2.5 h-2.5 text-white" />}
                   </div>
                 </td>
                 <td className="px-6 py-3">
                   <div className="flex flex-col">
                     <span className="text-white">{asset.name}</span>
                     <span className="text-[9px] text-white/20 uppercase tracking-widest">{asset.id}</span>
                   </div>
                 </td>
                 <td className="px-6 py-3 text-white/60">{asset.type}</td>
                 <td className="px-6 py-3 text-white/60">{asset.zone}</td>
                 <td className="px-6 py-3 text-white/40 font-mono text-[10px]">{asset.rNumber}</td>
                 <td className="px-6 py-3">
                   <div className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest inline-block border ${
                     asset.status === 'Critical' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                     asset.status === 'Warning' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                     'bg-green-500/20 text-green-400 border-green-500/30'
                   }`}>
                     {asset.status}
                   </div>
                 </td>
                 <td className="px-6 py-3">
                   {asset.alarmCount > 0 ? (
                     <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[8px] font-black uppercase tracking-widest">
                       <Icon name="bell" className="w-2.5 h-2.5" />
                       {asset.alarmCount}
                     </div>
                   ) : (
                     <span className="text-[10px] text-white/10 font-black uppercase tracking-widest">None</span>
                   )}
                 </td>
                 <td className="px-6 py-3">
                   <div className="flex items-center gap-3">
                     <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                       <div
                         className={`h-full rounded-full ${asset.health < 70 ? 'bg-red-500' : asset.health < 90 ? 'bg-yellow-500' : 'bg-green-500'}`}
                         style={{ width: `${asset.health}%` }}
                       />
                     </div>
                     <span className="text-[10px] text-white/40">{asset.health}%</span>
                   </div>
                 </td>
                 <td className="px-6 py-3 text-white/40">{asset.lastActivity}</td>
                 <td className="px-6 py-3 text-white/20 font-mono text-[9px]">{asset.technicalInfo}</td>
                 <td className="px-6 py-3 text-right relative">
                   <button
                     onClick={(e) => {
                       e.stopPropagation();
                       setOpenMenuId(openMenuId === asset.id ? null : asset.id);
                     }}
                     className="p-2 hover:bg-white/10 rounded-lg text-white/20 hover:text-white transition-colors relative z-20"
                   >
                     <Icon name="ellipsis-vertical" className="w-3.5 h-3.5" />
                   </button>


                   <AnimatePresence>
                     {openMenuId === asset.id && (
                       <>
                         <div
                           className="fixed inset-0 z-30"
                           onClick={(e) => {
                             e.stopPropagation();
                             setOpenMenuId(null);
                           }}
                         />
                         <motion.div
                           initial={{ opacity: 0, scale: 0.95, y: -10 }}
                           animate={{ opacity: 1, scale: 1, y: 0 }}
                           exit={{ opacity: 0, scale: 0.95, y: -10 }}
                           className="absolute right-6 top-full mt-2 w-48 bg-[#0B101B] border border-white/10 rounded-2xl shadow-2xl z-40 overflow-hidden"
                           onClick={(e) => e.stopPropagation()}
                         >
                           <div className="p-2 space-y-1">
                             <button
                               onClick={() => {
                                 onAnalyticsClick?.(asset.id);
                                 setOpenMenuId(null);
                               }}
                               className="w-full flex items-center gap-3 px-3 py-2 hover:bg-white/5 rounded-xl text-[10px] font-black text-white/60 hover:text-white transition-colors uppercase tracking-widest"
                             >
                               <Icon name="chart-line" className="w-3.5 h-3.5 text-indigo-400" />
                               View Analytics
                             </button>
                             <button
                               onClick={() => {
                                 onOverviewClick?.(asset.id);
                                 setOpenMenuId(null);
                               }}
                               className="w-full flex items-center gap-3 px-3 py-2 hover:bg-white/5 rounded-xl text-[10px] font-black text-white/60 hover:text-white transition-colors uppercase tracking-widest"
                             >
                               <Icon name="grid-2" className="w-3.5 h-3.5 text-indigo-400" />
                               View Overview
                             </button>
                             <button
                               onClick={() => {
                                 onLocateOnMap?.(asset.id);
                                 setOpenMenuId(null);
                               }}
                               className="w-full flex items-center gap-3 px-3 py-2 hover:bg-white/5 rounded-xl text-[10px] font-black text-white/60 hover:text-white transition-colors uppercase tracking-widest"
                             >
                               <Icon name="location-dot" className="w-3.5 h-3.5 text-indigo-400" />
                               Locate on Map
                             </button>
                             <div className="h-px bg-white/5 my-1" />
                             <button
                               className="w-full flex items-center gap-3 px-3 py-2 hover:bg-white/5 rounded-xl text-[10px] font-black text-white/60 hover:text-white transition-colors uppercase tracking-widest"
                             >
                               <Icon name="file-csv" className="w-3.5 h-3.5 text-white/20" />
                               Export Data
                             </button>
                             <button
                               className="w-full flex items-center gap-3 px-3 py-2 hover:bg-red-500/10 rounded-xl text-[10px] font-black text-red-400/60 hover:text-red-400 transition-colors uppercase tracking-widest"
                             >
                               <Icon name="bell-slash" className="w-3.5 h-3.5" />
                               Silence Alarms
                             </button>
                           </div>
                         </motion.div>
                       </>
                     )}
                   </AnimatePresence>
                 </td>
               </tr>
             );
           })}
         </tbody>
       </table>
     </div>
   </div>
 );
};




import React from 'react';
import { Icon } from '../Icon';


interface FilterContextBarProps {
 assetType: string;
 setAssetType: (type: string) => void;
 timeRange: string;
 setTimeRange: (range: string) => void;
 comparisonMode: 'single' | 'multi';
 setComparisonMode: (mode: 'single' | 'multi') => void;
}


export const FilterContextBar: React.FC<FilterContextBarProps> = ({
 assetType,
 setAssetType,
 timeRange,
 setTimeRange,
 comparisonMode,
 setComparisonMode
}) => {
 const [showAdvancedFilters, setShowAdvancedFilters] = React.useState(false);
 const [filters, setFilters] = React.useState({
   severity: ['Critical', 'Warning'],
   zone: 'All',
   healthRange: [0, 100]
 });


 return (
   <div className="relative">
     <div className="flex items-center justify-between bg-[#151B2B]/60 backdrop-blur-2xl p-4 rounded-2xl border border-white/5 shadow-2xl">
       <div className="flex items-center gap-12">
         {/* ... existing selectors ... */}
         <div className="flex flex-col">
           <label className="text-[9px] font-black uppercase tracking-widest text-white/30 mb-1.5">Asset Type</label>
           <div className="relative">
             <select
               value={assetType}
               onChange={(e) => setAssetType(e.target.value)}
               className="bg-transparent text-sm font-bold focus:outline-none cursor-pointer appearance-none pr-6 text-white/90 hover:text-white transition-colors"
             >
               <option value="All" className="bg-[#151B2B]">All Types</option>
               <option value="Point Machine" className="bg-[#151B2B]">Point Machine</option>
               <option value="Signal" className="bg-[#151B2B]">Signal</option>
               <option value="Track Circuit" className="bg-[#151B2B]">Track Circuit</option>
             </select>
             <Icon name="chevron-down" className="w-2.5 h-2.5 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-white/40" />
           </div>
         </div>


         <div className="flex flex-col">
           <label className="text-[9px] font-black uppercase tracking-widest text-white/30 mb-1.5">Time Range</label>
           <div className="relative">
             <select
               value={timeRange}
               onChange={(e) => setTimeRange(e.target.value)}
               className="bg-transparent text-sm font-bold focus:outline-none cursor-pointer appearance-none pr-6 text-white/90 hover:text-white transition-colors"
             >
               <option value="Last 24h" className="bg-[#151B2B]">Last 24h</option>
               <option value="Last 7d" className="bg-[#151B2B]">Last 7d</option>
               <option value="Last 30d" className="bg-[#151B2B]">Last 30d</option>
               <option value="Custom range" className="bg-[#151B2B]">Custom range</option>
             </select>
             <Icon name="chevron-down" className="w-2.5 h-2.5 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-white/40" />
           </div>
         </div>


         <div className="flex flex-col">
           <label className="text-[9px] font-black uppercase tracking-widest text-white/30 mb-1.5">Comparison Mode</label>
           <div className="flex p-1 bg-[#0B101B]/40 rounded-xl border border-white/5 shadow-inner">
             <button
               onClick={() => setComparisonMode('single')}
               className={`px-4 py-1.5 text-[10px] font-black rounded-lg transition-all duration-300 ${comparisonMode === 'single' ? 'bg-indigo-600 text-white shadow-lg' : 'text-white/30 hover:text-white/60'}`}
             >
               Single Asset
             </button>
             <button
               onClick={() => setComparisonMode('multi')}
               className={`px-4 py-1.5 text-[10px] font-black rounded-lg transition-all duration-300 ${comparisonMode === 'multi' ? 'bg-indigo-600 text-white shadow-lg' : 'text-white/30 hover:text-white/60'}`}
             >
               Multi-Asset
             </button>
           </div>
         </div>
       </div>


       <div className="flex items-center gap-4">
         <button
           onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
           className={`flex items-center gap-2 px-4 py-2 text-[10px] font-black rounded-xl transition-all border uppercase tracking-widest ${
             showAdvancedFilters
               ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-600/20'
               : 'bg-white/5 border-white/5 text-white/60 hover:bg-white/10 hover:text-white'
           }`}
         >
           <Icon name="filter" className="w-3.5 h-3.5" />
           Advanced Filters
         </button>
         <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-black rounded-xl transition-all shadow-lg shadow-indigo-600/20 uppercase tracking-widest">
           <Icon name="file-export" className="w-3.5 h-3.5" />
           Export
         </button>
       </div>
     </div>


     {/* Advanced Filters Dropdown */}
     {showAdvancedFilters && (
       <div className="absolute top-full right-0 mt-3 w-80 bg-[#151B2B]/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl p-6 z-50 animate-in fade-in slide-in-from-top-2 duration-300">
         <div className="flex items-center justify-between mb-6">
           <h4 className="text-[11px] font-black text-white uppercase tracking-widest">Advanced Filters</h4>
           <button
             onClick={() => setShowAdvancedFilters(false)}
             className="text-white/20 hover:text-white transition-colors"
           >
             <Icon name="xmark" className="w-4 h-4" />
           </button>
         </div>


         <div className="space-y-6">
           <div className="space-y-3">
             <label className="text-[9px] font-black text-white/30 uppercase tracking-widest">Severity Levels</label>
             <div className="flex flex-wrap gap-2">
               {['Critical', 'Warning', 'OK'].map(level => (
                 <button
                   key={level}
                   onClick={() => {
                     setFilters(prev => ({
                       ...prev,
                       severity: prev.severity.includes(level)
                         ? prev.severity.filter(l => l !== level)
                         : [...prev.severity, level]
                     }));
                   }}
                   className={`px-3 py-1.5 rounded-lg text-[10px] font-black border transition-all ${
                     filters.severity.includes(level)
                       ? 'bg-indigo-600/20 border-indigo-500/50 text-indigo-400'
                       : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'
                   }`}
                 >
                   {level}
                 </button>
               ))}
             </div>
           </div>


           <div className="space-y-3">
             <label className="text-[9px] font-black text-white/30 uppercase tracking-widest">Zone / Location</label>
             <select
               value={filters.zone}
               onChange={(e) => setFilters(prev => ({ ...prev, zone: e.target.value }))}
               className="w-full bg-[#0B101B] border border-white/5 rounded-xl px-4 py-2.5 text-[11px] font-black text-white focus:outline-none focus:border-indigo-500/50 transition-colors"
             >
               <option value="All">All Zones</option>
               <option value="Zone A">Zone A</option>
               <option value="Zone B">Zone B</option>
               <option value="Zone C">Zone C</option>
             </select>
           </div>


           <div className="space-y-3">
             <div className="flex items-center justify-between">
               <label className="text-[9px] font-black text-white/30 uppercase tracking-widest">Health Range</label>
               <span className="text-[10px] font-black text-indigo-400">{filters.healthRange[0]}% - {filters.healthRange[1]}%</span>
             </div>
             <input
               type="range"
               min="0"
               max="100"
               value={filters.healthRange[1]}
               onChange={(e) => setFilters(prev => ({ ...prev, healthRange: [prev.healthRange[0], parseInt(e.target.value)] }))}
               className="w-full h-1.5 bg-[#0B101B] rounded-full appearance-none cursor-pointer accent-indigo-500"
             />
           </div>


           <div className="flex gap-3 pt-2">
             <button
               onClick={() => setFilters({ severity: ['Critical', 'Warning'], zone: 'All', healthRange: [0, 100] })}
               className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white/40 hover:text-white text-[10px] font-black rounded-xl transition-all uppercase tracking-widest"
             >
               Reset
             </button>
             <button
               onClick={() => setShowAdvancedFilters(false)}
               className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-black rounded-xl transition-all shadow-lg shadow-indigo-600/20 uppercase tracking-widest"
             >
               Apply
             </button>
           </div>
         </div>
       </div>
     )}
   </div>
 );
};








import React from 'react';
import { Icon } from '../Icon';


interface KPICardProps {
 id: string;
 label: string;
 value: string | number;
 description: string;
 status?: 'positive' | 'warning' | 'critical' | 'neutral';
}


const KPICard: React.FC<KPICardProps> = ({ label, value, description, status = 'neutral' }) => {
 const statusColors = {
   positive: 'text-green-500 bg-green-500/10 border-green-500/20',
   warning: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20',
   critical: 'text-red-500 bg-red-500/10 border-red-500/20',
   neutral: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
 };


 return (
   <div className="flex-1 bg-[#151B2B]/60 backdrop-blur-md border border-white/5 rounded-2xl p-4 flex flex-col gap-1 shadow-xl hover:bg-white/5 transition-all cursor-default group">
     <div className="flex items-center justify-between mb-1">
       <span className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] group-hover:text-white/50 transition-colors">{label}</span>
       <div className={`w-2 h-2 rounded-full animate-pulse ${status === 'positive' ? 'bg-green-500' : status === 'warning' ? 'bg-yellow-500' : status === 'critical' ? 'bg-red-500' : 'bg-indigo-500'}`} />
     </div>
     <div className="flex items-baseline gap-2">
       <span className={`text-2xl font-black tracking-tighter ${status === 'critical' ? 'text-red-500' : status === 'warning' ? 'text-yellow-500' : 'text-white'}`}>
         {value}
       </span>
     </div>
     <p className="text-[9px] text-white/20 font-bold uppercase tracking-widest mt-1">{description}</p>
   </div>
 );
};


export const GlobalKPIHeader: React.FC = () => {
 return (
   <div className="flex gap-4 w-full">
     <KPICard
       id="total_assets"
       label="Total Assets"
       value={124}
       description="Fleet Scope"
     />
     <KPICard
       id="operational"
       label="Operational"
       value={112}
       description="Healthy Status"
       status="positive"
     />
     <KPICard
       id="warning"
       label="Warning"
       value={8}
       description="Attention Required"
       status="warning"
     />
     <KPICard
       id="critical"
       label="Critical"
       value={4}
       description="Immediate Action"
       status="critical"
     />
     <KPICard
       id="active_alerts"
       label="Active Alerts"
       value={24}
       description="Current Scope"
       status="critical"
     />
   </div>
 );
};







import React, { useState, useMemo } from 'react';
import {
 LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
 Legend, AreaChart, Area, BarChart, Bar
} from 'recharts';
import { Icon } from '../Icon';
import { MOCK_ANALYTICS_DATA } from '../../data/analyticsData';


const MOCK_TREND_DATA = [
 { date: '2026-03-01', RBC_01: 98, RBC_03: 70, NTG_01: 95, duration: 4.2, drift: 0.1 },
 { date: '2026-03-05', RBC_01: 97, RBC_03: 68, NTG_01: 94, duration: 4.3, drift: 0.2 },
 { date: '2026-03-10', RBC_01: 95, RBC_03: 65, NTG_01: 92, duration: 4.5, drift: 0.4 },
 { date: '2026-03-15', RBC_01: 92, RBC_03: 62, NTG_01: 90, duration: 4.8, drift: 0.8 },
 { date: '2026-03-20', RBC_01: 88, RBC_03: 58, NTG_01: 88, duration: 5.2, drift: 1.5 },
 { date: '2026-03-25', RBC_01: 85, RBC_03: 55, NTG_01: 85, duration: 5.5, drift: 2.1 },
 { date: '2026-03-30', RBC_01: 82, RBC_03: 52, NTG_01: 82, duration: 5.8, drift: 2.8 },
];


interface MacroStatisticsWidgetProps {
 selectedAssets: string[];
}


export const MacroStatisticsWidget: React.FC<MacroStatisticsWidgetProps> = ({ selectedAssets }) => {
 const [activeMetric, setActiveMetric] = useState<'health' | 'duration' | 'drift'>('health');
  const metrics = [
   { id: 'health', label: 'Health Evolution', icon: 'heart-pulse', color: 'text-green-400' },
   { id: 'duration', label: 'Movement Duration', icon: 'clock', color: 'text-blue-400' },
   { id: 'drift', label: 'Performance Drift', icon: 'chart-line', color: 'text-red-400' },
 ];


 const stats = useMemo(() => {
   return [
     { label: 'Mean Value', value: '89.4%', trend: 'down', trendValue: '2.1%' },
     { label: 'Standard Dev.', value: '4.2', trend: 'up', trendValue: '0.5' },
     { label: 'MTBF (Avg)', value: '1.2k h', trend: 'stable', trendValue: '0%' },
     { label: 'Anomalies', value: '3', trend: 'up', trendValue: '+1' },
   ];
 }, [activeMetric, selectedAssets]);


 return (
   <div className="flex bg-[#151B2B]/40 backdrop-blur-md rounded-2xl border border-white/5 shadow-xl overflow-hidden min-h-[450px]">
     {/* Left Panel: Metric Selection */}
     <div className="w-64 border-r border-white/5 flex flex-col bg-[#0B101B]/20">
       <div className="p-4 border-b border-white/5 flex items-center justify-between">
         <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Analysis Metrics</span>
         <Icon name="sliders" className="w-3 h-3 text-white/20" />
       </div>
       <div className="p-3 space-y-2">
         {metrics.map(metric => (
           <button
             key={metric.id}
             onClick={() => setActiveMetric(metric.id as any)}
             className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all ${
               activeMetric === metric.id
                 ? 'bg-indigo-600/10 border-indigo-500/30 text-white shadow-lg'
                 : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'
             }`}
           >
             <Icon name={metric.icon as any} className={`w-4 h-4 ${activeMetric === metric.id ? metric.color : 'text-white/20'}`} />
             <span className="text-[10px] font-black uppercase tracking-wider">{metric.label}</span>
           </button>
         ))}
       </div>
      
       <div className="mt-auto p-4 border-t border-white/5">
         <div className="p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10 space-y-2">
           <div className="flex items-center gap-2">
             <Icon name="circle-info" className="w-3 h-3 text-indigo-400" />
             <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">Trend Logic</span>
           </div>
           <p className="text-[9px] font-bold text-white/40 leading-relaxed">
             Macro-statistics are calculated post-movement using CBM reconstruction error and historical baselines.
           </p>
         </div>
       </div>
     </div>


     {/* Center Panel: Visualization */}
     <div className="flex-1 flex flex-col min-w-0">
       <div className="p-4 border-b border-white/5 flex items-center justify-between bg-[#0B101B]/30">
         <div className="flex items-center gap-3">
           <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
           <span className="text-[10px] font-black text-white uppercase tracking-widest">
             {metrics.find(m => m.id === activeMetric)?.label} • Fleet Comparison
           </span>
         </div>
         <div className="flex items-center gap-2">
           <button className="p-2 hover:bg-white/5 rounded-lg text-white/20 hover:text-white transition-colors">
             <Icon name="download" className="w-3.5 h-3.5" />
           </button>
           <button className="p-2 hover:bg-white/5 rounded-lg text-white/20 hover:text-white transition-colors">
             <Icon name="expand" className="w-3.5 h-3.5" />
           </button>
         </div>
       </div>


       <div className="flex-1 p-6 relative">
         <ResponsiveContainer width="100%" height="100%">
           {activeMetric === 'health' ? (
             <LineChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 domain={[0, 100]}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Legend
                 verticalAlign="top"
                 align="right"
                 iconType="circle"
                 wrapperStyle={{ fontSize: '9px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', paddingBottom: '20px' }}
               />
               {selectedAssets.map((assetId, idx) => (
                 <Line
                   key={assetId}
                   type="monotone"
                   dataKey={assetId}
                   name={assetId.replace('_', ' ')}
                   stroke={['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][idx % 5]}
                   strokeWidth={3}
                   dot={{ r: 4, strokeWidth: 2, stroke: '#151B2B', fill: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][idx % 5] }}
                   activeDot={{ r: 6, strokeWidth: 0 }}
                 />
               ))}
             </LineChart>
           ) : activeMetric === 'duration' ? (
             <BarChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Bar dataKey="duration" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={20} />
             </BarChart>
           ) : (
             <LineChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Line type="monotone" dataKey="drift" stroke="#ef4444" strokeWidth={3} dot={{ fill: '#ef4444', strokeWidth: 2, r: 4, stroke: '#151B2B' }} />
             </LineChart>
           )}
         </ResponsiveContainer>
       </div>
     </div>


     {/* Right Panel: Insights & Stats */}
     <div className="w-64 border-l border-white/5 flex flex-col bg-[#0B101B]/20">
       <div className="p-4 border-b border-white/5 flex items-center justify-between">
         <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Statistical Insights</span>
         <Icon name="calculator" className="w-3 h-3 text-white/20" />
       </div>
       <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
         {stats.map((stat, idx) => (
           <div key={idx} className="bg-white/5 border border-white/5 rounded-2xl p-4 space-y-1.5 hover:bg-white/10 transition-all cursor-default group">
             <span className="text-[9px] font-black text-white/30 uppercase tracking-widest group-hover:text-white/50 transition-colors">{stat.label}</span>
             <div className="flex items-end justify-between">
               <span className="text-xl font-black text-white tracking-tight">{stat.value}</span>
               <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[8px] font-black uppercase ${
                 stat.trend === 'up' ? 'bg-green-500/20 text-green-400' :
                 stat.trend === 'down' ? 'bg-red-500/20 text-red-400' :
                 'bg-white/10 text-white/40'
               }`}>
                 <Icon name={stat.trend === 'up' ? 'arrow-up' : stat.trend === 'down' ? 'arrow-down' : 'minus'} className="w-2 h-2" />
                 {stat.trendValue}
               </div>
             </div>
           </div>
         ))}


         <div className="pt-4 space-y-3">
           <h4 className="text-[9px] font-black text-white/20 uppercase tracking-widest">Detected Anomalies</h4>
           <div className="space-y-2">
             <div className="flex items-center gap-3 p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
               <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
               <div className="flex flex-col">
                 <span className="text-[10px] font-black text-white/80">Drift Anomaly</span>
                 <span className="text-[8px] font-bold text-white/30 uppercase">Mar 24, 2026</span>
               </div>
             </div>
           </div>
         </div>
       </div>
     </div>
   </div>
 );
};








import React, { useState, useMemo } from 'react';
import {
 LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
 Legend, AreaChart, Area, BarChart, Bar
} from 'recharts';
import { Icon } from '../Icon';
import { MOCK_ANALYTICS_DATA } from '../../data/analyticsData';


const MOCK_TREND_DATA = [
 { date: '2026-03-01', RBC_01: 98, RBC_03: 70, NTG_01: 95, duration: 4.2, drift: 0.1 },
 { date: '2026-03-05', RBC_01: 97, RBC_03: 68, NTG_01: 94, duration: 4.3, drift: 0.2 },
 { date: '2026-03-10', RBC_01: 95, RBC_03: 65, NTG_01: 92, duration: 4.5, drift: 0.4 },
 { date: '2026-03-15', RBC_01: 92, RBC_03: 62, NTG_01: 90, duration: 4.8, drift: 0.8 },
 { date: '2026-03-20', RBC_01: 88, RBC_03: 58, NTG_01: 88, duration: 5.2, drift: 1.5 },
 { date: '2026-03-25', RBC_01: 85, RBC_03: 55, NTG_01: 85, duration: 5.5, drift: 2.1 },
 { date: '2026-03-30', RBC_01: 82, RBC_03: 52, NTG_01: 82, duration: 5.8, drift: 2.8 },
];


interface MacroStatisticsWidgetProps {
 selectedAssets: string[];
}


export const MacroStatisticsWidget: React.FC<MacroStatisticsWidgetProps> = ({ selectedAssets }) => {
 const [activeMetric, setActiveMetric] = useState<'health' | 'duration' | 'drift'>('health');
  const metrics = [
   { id: 'health', label: 'Health Evolution', icon: 'heart-pulse', color: 'text-green-400' },
   { id: 'duration', label: 'Movement Duration', icon: 'clock', color: 'text-blue-400' },
   { id: 'drift', label: 'Performance Drift', icon: 'chart-line', color: 'text-red-400' },
 ];


 const stats = useMemo(() => {
   return [
     { label: 'Mean Value', value: '89.4%', trend: 'down', trendValue: '2.1%' },
     { label: 'Standard Dev.', value: '4.2', trend: 'up', trendValue: '0.5' },
     { label: 'MTBF (Avg)', value: '1.2k h', trend: 'stable', trendValue: '0%' },
     { label: 'Anomalies', value: '3', trend: 'up', trendValue: '+1' },
   ];
 }, [activeMetric, selectedAssets]);


 return (
   <div className="flex bg-[#151B2B]/40 backdrop-blur-md rounded-2xl border border-white/5 shadow-xl overflow-hidden min-h-[450px]">
     {/* Left Panel: Metric Selection */}
     <div className="w-64 border-r border-white/5 flex flex-col bg-[#0B101B]/20">
       <div className="p-4 border-b border-white/5 flex items-center justify-between">
         <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Analysis Metrics</span>
         <Icon name="sliders" className="w-3 h-3 text-white/20" />
       </div>
       <div className="p-3 space-y-2">
         {metrics.map(metric => (
           <button
             key={metric.id}
             onClick={() => setActiveMetric(metric.id as any)}
             className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all ${
               activeMetric === metric.id
                 ? 'bg-indigo-600/10 border-indigo-500/30 text-white shadow-lg'
                 : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'
             }`}
           >
             <Icon name={metric.icon as any} className={`w-4 h-4 ${activeMetric === metric.id ? metric.color : 'text-white/20'}`} />
             <span className="text-[10px] font-black uppercase tracking-wider">{metric.label}</span>
           </button>
         ))}
       </div>
      
       <div className="mt-auto p-4 border-t border-white/5">
         <div className="p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10 space-y-2">
           <div className="flex items-center gap-2">
             <Icon name="circle-info" className="w-3 h-3 text-indigo-400" />
             <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">Trend Logic</span>
           </div>
           <p className="text-[9px] font-bold text-white/40 leading-relaxed">
             Macro-statistics are calculated post-movement using CBM reconstruction error and historical baselines.
           </p>
         </div>
       </div>
     </div>


     {/* Center Panel: Visualization */}
     <div className="flex-1 flex flex-col min-w-0">
       <div className="p-4 border-b border-white/5 flex items-center justify-between bg-[#0B101B]/30">
         <div className="flex items-center gap-3">
           <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
           <span className="text-[10px] font-black text-white uppercase tracking-widest">
             {metrics.find(m => m.id === activeMetric)?.label} • Fleet Comparison
           </span>
         </div>
         <div className="flex items-center gap-2">
           <button className="p-2 hover:bg-white/5 rounded-lg text-white/20 hover:text-white transition-colors">
             <Icon name="download" className="w-3.5 h-3.5" />
           </button>
           <button className="p-2 hover:bg-white/5 rounded-lg text-white/20 hover:text-white transition-colors">
             <Icon name="expand" className="w-3.5 h-3.5" />
           </button>
         </div>
       </div>


       <div className="flex-1 p-6 relative">
         <ResponsiveContainer width="100%" height="100%">
           {activeMetric === 'health' ? (
             <LineChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 domain={[0, 100]}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Legend
                 verticalAlign="top"
                 align="right"
                 iconType="circle"
                 wrapperStyle={{ fontSize: '9px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', paddingBottom: '20px' }}
               />
               {selectedAssets.map((assetId, idx) => (
                 <Line
                   key={assetId}
                   type="monotone"
                   dataKey={assetId}
                   name={assetId.replace('_', ' ')}
                   stroke={['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][idx % 5]}
                   strokeWidth={3}
                   dot={{ r: 4, strokeWidth: 2, stroke: '#151B2B', fill: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][idx % 5] }}
                   activeDot={{ r: 6, strokeWidth: 0 }}
                 />
               ))}
             </LineChart>
           ) : activeMetric === 'duration' ? (
             <BarChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Bar dataKey="duration" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={20} />
             </BarChart>
           ) : (
             <LineChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Line type="monotone" dataKey="drift" stroke="#ef4444" strokeWidth={3} dot={{ fill: '#ef4444', strokeWidth: 2, r: 4, stroke: '#151B2B' }} />
             </LineChart>
           )}
         </ResponsiveContainer>
       </div>
     </div>


     {/* Right Panel: Insights & Stats */}
     <div className="w-64 border-l border-white/5 flex flex-col bg-[#0B101B]/20">
       <div className="p-4 border-b border-white/5 flex items-center justify-between">
         <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Statistical Insights</span>
         <Icon name="calculator" className="w-3 h-3 text-white/20" />
       </div>
       <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
         {stats.map((stat, idx) => (
           <div key={idx} className="bg-white/5 border border-white/5 rounded-2xl p-4 space-y-1.5 hover:bg-white/10 transition-all cursor-default group">
             <span className="text-[9px] font-black text-white/30 uppercase tracking-widest group-hover:text-white/50 transition-colors">{stat.label}</span>
             <div className="flex items-end justify-between">
               <span className="text-xl font-black text-white tracking-tight">{stat.value}</span>
               <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[8px] font-black uppercase ${
                 stat.trend === 'up' ? 'bg-green-500/20 text-green-400' :
                 stat.trend === 'down' ? 'bg-red-500/20 text-red-400' :
                 'bg-white/10 text-white/40'
               }`}>
                 <Icon name={stat.trend === 'up' ? 'arrow-up' : stat.trend === 'down' ? 'arrow-down' : 'minus'} className="w-2 h-2" />
                 {stat.trendValue}
               </div>
             </div>
           </div>
         ))}


         <div className="pt-4 space-y-3">
           <h4 className="text-[9px] font-black text-white/20 uppercase tracking-widest">Detected Anomalies</h4>
           <div className="space-y-2">
             <div className="flex items-center gap-3 p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
               <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
               <div className="flex flex-col">
                 <span className="text-[10px] font-black text-white/80">Drift Anomaly</span>
                 <span className="text-[8px] font-bold text-white/30 uppercase">Mar 24, 2026</span>
               </div>
             </div>
           </div>
         </div>
       </div>
     </div>
   </div>
 );
};






import React, { useState, useMemo } from 'react';
import {
 LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
 Legend, AreaChart, Area, BarChart, Bar
} from 'recharts';
import { Icon } from '../Icon';
import { MOCK_ANALYTICS_DATA } from '../../data/analyticsData';


const MOCK_TREND_DATA = [
 { date: '2026-03-01', RBC_01: 98, RBC_03: 70, NTG_01: 95, duration: 4.2, drift: 0.1 },
 { date: '2026-03-05', RBC_01: 97, RBC_03: 68, NTG_01: 94, duration: 4.3, drift: 0.2 },
 { date: '2026-03-10', RBC_01: 95, RBC_03: 65, NTG_01: 92, duration: 4.5, drift: 0.4 },
 { date: '2026-03-15', RBC_01: 92, RBC_03: 62, NTG_01: 90, duration: 4.8, drift: 0.8 },
 { date: '2026-03-20', RBC_01: 88, RBC_03: 58, NTG_01: 88, duration: 5.2, drift: 1.5 },
 { date: '2026-03-25', RBC_01: 85, RBC_03: 55, NTG_01: 85, duration: 5.5, drift: 2.1 },
 { date: '2026-03-30', RBC_01: 82, RBC_03: 52, NTG_01: 82, duration: 5.8, drift: 2.8 },
];


interface MacroStatisticsWidgetProps {
 selectedAssets: string[];
}


export const MacroStatisticsWidget: React.FC<MacroStatisticsWidgetProps> = ({ selectedAssets }) => {
 const [activeMetric, setActiveMetric] = useState<'health' | 'duration' | 'drift'>('health');
  const metrics = [
   { id: 'health', label: 'Health Evolution', icon: 'heart-pulse', color: 'text-green-400' },
   { id: 'duration', label: 'Movement Duration', icon: 'clock', color: 'text-blue-400' },
   { id: 'drift', label: 'Performance Drift', icon: 'chart-line', color: 'text-red-400' },
 ];


 const stats = useMemo(() => {
   return [
     { label: 'Mean Value', value: '89.4%', trend: 'down', trendValue: '2.1%' },
     { label: 'Standard Dev.', value: '4.2', trend: 'up', trendValue: '0.5' },
     { label: 'MTBF (Avg)', value: '1.2k h', trend: 'stable', trendValue: '0%' },
     { label: 'Anomalies', value: '3', trend: 'up', trendValue: '+1' },
   ];
 }, [activeMetric, selectedAssets]);


 return (
   <div className="flex bg-[#151B2B]/40 backdrop-blur-md rounded-2xl border border-white/5 shadow-xl overflow-hidden min-h-[450px]">
     {/* Left Panel: Metric Selection */}
     <div className="w-64 border-r border-white/5 flex flex-col bg-[#0B101B]/20">
       <div className="p-4 border-b border-white/5 flex items-center justify-between">
         <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Analysis Metrics</span>
         <Icon name="sliders" className="w-3 h-3 text-white/20" />
       </div>
       <div className="p-3 space-y-2">
         {metrics.map(metric => (
           <button
             key={metric.id}
             onClick={() => setActiveMetric(metric.id as any)}
             className={`w-full flex items-center gap-3 p-3 rounded-xl border transition-all ${
               activeMetric === metric.id
                 ? 'bg-indigo-600/10 border-indigo-500/30 text-white shadow-lg'
                 : 'bg-white/5 border-white/5 text-white/40 hover:bg-white/10'
             }`}
           >
             <Icon name={metric.icon as any} className={`w-4 h-4 ${activeMetric === metric.id ? metric.color : 'text-white/20'}`} />
             <span className="text-[10px] font-black uppercase tracking-wider">{metric.label}</span>
           </button>
         ))}
       </div>
      
       <div className="mt-auto p-4 border-t border-white/5">
         <div className="p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10 space-y-2">
           <div className="flex items-center gap-2">
             <Icon name="circle-info" className="w-3 h-3 text-indigo-400" />
             <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">Trend Logic</span>
           </div>
           <p className="text-[9px] font-bold text-white/40 leading-relaxed">
             Macro-statistics are calculated post-movement using CBM reconstruction error and historical baselines.
           </p>
         </div>
       </div>
     </div>


     {/* Center Panel: Visualization */}
     <div className="flex-1 flex flex-col min-w-0">
       <div className="p-4 border-b border-white/5 flex items-center justify-between bg-[#0B101B]/30">
         <div className="flex items-center gap-3">
           <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
           <span className="text-[10px] font-black text-white uppercase tracking-widest">
             {metrics.find(m => m.id === activeMetric)?.label} • Fleet Comparison
           </span>
         </div>
         <div className="flex items-center gap-2">
           <button className="p-2 hover:bg-white/5 rounded-lg text-white/20 hover:text-white transition-colors">
             <Icon name="download" className="w-3.5 h-3.5" />
           </button>
           <button className="p-2 hover:bg-white/5 rounded-lg text-white/20 hover:text-white transition-colors">
             <Icon name="expand" className="w-3.5 h-3.5" />
           </button>
         </div>
       </div>


       <div className="flex-1 p-6 relative">
         <ResponsiveContainer width="100%" height="100%">
           {activeMetric === 'health' ? (
             <LineChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 domain={[0, 100]}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Legend
                 verticalAlign="top"
                 align="right"
                 iconType="circle"
                 wrapperStyle={{ fontSize: '9px', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.1em', paddingBottom: '20px' }}
               />
               {selectedAssets.map((assetId, idx) => (
                 <Line
                   key={assetId}
                   type="monotone"
                   dataKey={assetId}
                   name={assetId.replace('_', ' ')}
                   stroke={['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][idx % 5]}
                   strokeWidth={3}
                   dot={{ r: 4, strokeWidth: 2, stroke: '#151B2B', fill: ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'][idx % 5] }}
                   activeDot={{ r: 6, strokeWidth: 0 }}
                 />
               ))}
             </LineChart>
           ) : activeMetric === 'duration' ? (
             <BarChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Bar dataKey="duration" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={20} />
             </BarChart>
           ) : (
             <LineChart data={MOCK_TREND_DATA}>
               <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
               <XAxis
                 dataKey="date"
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
                 dy={10}
               />
               <YAxis
                 axisLine={false}
                 tickLine={false}
                 tick={{ fill: '#ffffff20', fontSize: 9, fontWeight: 900 }}
               />
               <Tooltip
                 contentStyle={{ backgroundColor: '#0B101B', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', fontSize: '10px' }}
                 itemStyle={{ color: '#fff', fontWeight: 900 }}
               />
               <Line type="monotone" dataKey="drift" stroke="#ef4444" strokeWidth={3} dot={{ fill: '#ef4444', strokeWidth: 2, r: 4, stroke: '#151B2B' }} />
             </LineChart>
           )}
         </ResponsiveContainer>
       </div>
     </div>


     {/* Right Panel: Insights & Stats */}
     <div className="w-64 border-l border-white/5 flex flex-col bg-[#0B101B]/20">
       <div className="p-4 border-b border-white/5 flex items-center justify-between">
         <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">Statistical Insights</span>
         <Icon name="calculator" className="w-3 h-3 text-white/20" />
       </div>
       <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-4">
         {stats.map((stat, idx) => (
           <div key={idx} className="bg-white/5 border border-white/5 rounded-2xl p-4 space-y-1.5 hover:bg-white/10 transition-all cursor-default group">
             <span className="text-[9px] font-black text-white/30 uppercase tracking-widest group-hover:text-white/50 transition-colors">{stat.label}</span>
             <div className="flex items-end justify-between">
               <span className="text-xl font-black text-white tracking-tight">{stat.value}</span>
               <div className={`flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[8px] font-black uppercase ${
                 stat.trend === 'up' ? 'bg-green-500/20 text-green-400' :
                 stat.trend === 'down' ? 'bg-red-500/20 text-red-400' :
                 'bg-white/10 text-white/40'
               }`}>
                 <Icon name={stat.trend === 'up' ? 'arrow-up' : stat.trend === 'down' ? 'arrow-down' : 'minus'} className="w-2 h-2" />
                 {stat.trendValue}
               </div>
             </div>
           </div>
         ))}


         <div className="pt-4 space-y-3">
           <h4 className="text-[9px] font-black text-white/20 uppercase tracking-widest">Detected Anomalies</h4>
           <div className="space-y-2">
             <div className="flex items-center gap-3 p-3 bg-red-500/5 border border-red-500/10 rounded-xl">
               <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
               <div className="flex flex-col">
                 <span className="text-[10px] font-black text-white/80">Drift Anomaly</span>
                 <span className="text-[8px] font-bold text-white/30 uppercase">Mar 24, 2026</span>
               </div>
             </div>
           </div>
         </div>
       </div>
     </div>
   </div>
 );
};




the Asset analytics page, and create all the specifications of those widgets with the responsiveness and the behaviors that the user used to work on that page:


```json
{
  "meta": {
    "document_title": "Assets Analytics Page - Complete Implementation Specification",
    "version": "3.0.0",
    "target_audience": "AI Code Generation Systems (Lovable, v0, Bolt, Cursor, etc.)",
    "purpose": "Generate a fully functional Assets Analytics Page with all widgets, workspace architecture, user interactions, and responsive behaviors",
    "output_type": "Production-ready React/Next.js application",
    "design_system": "Modern enterprise design system with shadcn/ui or similar",
    "state_management": "Redux Toolkit or Zustand recommended",
    "charting_library": "Recharts, Chart.js, or Plotly",
    "table_library": "TanStack Table (React Table v8) with virtualization",
    "styling": "Tailwind CSS with component variants",
    "typescript": "Required - full type safety",
    "accessibility": "WCAG 2.1 AA compliant"
  },

  "project_overview": {
    "page_name": "Assets Analytics Page",
    "legacy_name": "Measurement View",
    "core_purpose": "Fleet-level analytical workspace enabling asset selection via table-first interaction, deep movement-level analysis via generic curve widgets, and long-term trend analysis via macro-statistics widgets",
    "primary_users": [
      "Fleet maintenance engineers",
      "Diagnostic specialists", 
      "Operations managers",
      "Technical analysts"
    ],
    "key_capabilities": [
      "Manage fleets of 300-1000+ assets via high-performance virtualized table",
      "Select assets through table-first interaction model",
      "Analyze movement-level diagnostics with typed data rendering",
      "Compare single asset across multiple movements OR multiple assets at single movement",
      "Track long-term health trends via macro-statistics",
      "Manage thresholds and reference curves",
      "Export analytical data in multiple formats",
      "Navigate from multiple entry points with context preservation"
    ],
    "supported_asset_types": [
      {
        "type": "Point Machine",
        "code": "PM",
        "typical_movement_duration": "~5 seconds",
        "primary_metrics": ["Current", "Voltage", "Position", "RMS"],
        "supports_thresholds": false,
        "supports_negative_rms": false
      },
      {
        "type": "Signal", 
        "code": "SIG",
        "typical_capture_window": "~20 minutes",
        "primary_metrics": ["Current", "Voltage"],
        "supports_thresholds": true,
        "supports_negative_rms": false
      },
      {
        "type": "Track Circuit",
        "code": "TC",
        "typical_capture_window": "Variable",
        "primary_metrics": ["RMS"],
        "supports_thresholds": false,
        "supports_negative_rms": true
      }
    ]
  },

  "technical_architecture": {
    "stack_requirements": {
      "frontend_framework": "React 18+ or Next.js 14+",
      "language": "TypeScript 5+",
      "state_management": "Redux Toolkit or Zustand with persist middleware",
      "styling": "Tailwind CSS 3+ with custom design tokens",
      "component_library": "shadcn/ui or Radix UI primitives",
      "table": "TanStack Table v8 with virtual scrolling",
      "charts": "Recharts or Chart.js with TypeScript types",
      "date_handling": "date-fns or dayjs",
      "form_validation": "Zod or Yup",
      "api_client": "Axios or React Query",
      "build_tool": "Vite or Next.js built-in"
    },

    "folder_structure": {
      "src": {
        "pages": {
          "assets-analytics": "Main page component",
          "_description": "Page-level components and routing"
        },
        "components": {
          "assets-analytics": {
            "GlobalKPIHeader": "Fleet-level KPI cards",
            "FilterContextBar": "Filtering and mode selection",
            "AssetTable": "Virtualized asset table",
            "GenericCurveWidget": "Movement analysis widget",
            "MacroStatisticsWidget": "Trend analysis widget",
            "MapView": "Optional map integration",
            "_description": "Page-specific components"
          },
          "shared": {
            "KPICard": "Reusable KPI card",
            "StatusBadge": "Status indicator",
            "MetricToggle": "Layer toggle component",
            "ExportButton": "Data export",
            "_description": "Shared components"
          }
        },
        "hooks": {
          "useAssetSelection": "Asset selection state management",
          "useComparisonMode": "Comparison mode logic",
          "useMovementData": "Movement data fetching",
          "useGreyingRules": "Greying-out logic",
          "_description": "Custom React hooks"
        },
        "store": {
          "slices": {
            "globalFilters": "Page-level filters",
            "assetSelection": "Selected assets",
            "movementSelection": "Selected movements",
            "dataLayers": "Active metric layers",
            "userPreferences": "User settings"
          },
          "_description": "Redux slices or Zustand stores"
        },
        "types": {
          "asset.types": "Asset type definitions",
          "movement.types": "Movement data types",
          "metric.types": "Metric type definitions",
          "api.types": "API response types",
          "_description": "TypeScript type definitions"
        },
        "utils": {
          "dataTyping": "Metric typing and validation",
          "greyingLogic": "Greying-out rule engine",
          "chartHelpers": "Chart configuration helpers",
          "exportHelpers": "Data export utilities",
          "_description": "Utility functions"
        },
        "services": {
          "assetService": "Asset API calls",
          "movementService": "Movement data API",
          "healthIndicatorService": "Health indicator calculations",
          "_description": "API service layer"
        },
        "constants": {
          "assetTypes": "Asset type configurations",
          "metricTypes": "Metric type definitions",
          "colorPalette": "Chart colors",
          "thresholds": "Default thresholds",
          "_description": "Application constants"
        }
      }
    },

    "state_management_architecture": {
      "global_state": {
        "filters": {
          "assetType": "string[]",
          "timeRange": "{ start: Date, end: Date }",
          "status": "('OK' | 'Warning' | 'Critical')[]",
          "areaStation": "string[]",
          "alarmSeverity": "string[]"
        },
        "assetSelection": {
          "selectedAssetIds": "string[]",
          "comparisonMode": "'single' | 'multi'"
        },
        "movementSelection": {
          "singleMode": "{ assetId: string, movementIds: string[] }",
          "multiMode": "{ assetId: string, movementId: string }[]"
        },
        "dataLayers": {
          "enabledMetrics": "string[]",
          "thresholdVisible": "boolean",
          "reconstructionErrorMode": "'curve' | 'points'",
          "referenceCurveEnabled": "boolean"
        },
        "macroWidget": {
          "selectedMetric": "string",
          "timeRange": "{ start: Date, end: Date }",
          "aggregationLevel": "'raw' | 'daily' | 'weekly' | 'monthly'"
        },
        "userPreferences": {
          "tableColumnVisibility": "Record<string, boolean>",
          "tableColumnOrder": "string[]",
          "chartColors": "Record<string, string>",
          "defaultComparisonMode": "'single' | 'multi'"
        }
      },

      "derived_state": {
        "filteredAssets": "Computed from global filters + asset list",
        "availableMetrics": "Computed from selected asset types",
        "greyedOutAssets": "Computed from comparison mode + selection",
        "greyedOutMetrics": "Computed from comparison mode + metric selection",
        "kpiValues": "Computed from filtered assets"
      },

      "async_state": {
        "assetList": "{ data, loading, error }",
        "movementData": "{ data, loading, error }",
        "macroStatistics": "{ data, loading, error }",
        "healthIndicators": "{ data, loading, error }"
      }
    },

    "data_flow": {
      "flow_001_page_load": [
        "1. User navigates to page (potentially with URL params)",
        "2. Parse URL params to determine initial state",
        "3. Fetch asset list based on user permissions",
        "4. Apply initial filters from URL or defaults",
        "5. Render KPI header, filter bar, and asset table",
        "6. Widgets show empty state prompting asset selection"
      ],

      "flow_002_asset_selection": [
        "1. User selects asset(s) from table",
        "2. Update assetSelection state",
        "3. Apply greying-out rules based on comparison mode",
        "4. Fetch movement list for selected asset(s)",
        "5. Update movement selector UI",
        "6. Widgets remain in empty state until movements selected"
      ],

      "flow_003_movement_selection": [
        "1. User selects movement(s) from movement selector",
        "2. Update movementSelection state",
        "3. Fetch detailed movement data",
        "4. Render curves in Generic Curve Widget",
        "5. Update right panel with contextual insights"
      ],

      "flow_004_mode_switch": [
        "1. User toggles comparison mode",
        "2. Update comparisonMode state",
        "3. Apply greying-out rules for new mode",
        "4. Reorganize movement selector UI",
        "5. Clear invalid selections (e.g., multiple movements in multi-asset mode)",
        "6. Show toast notification explaining mode change",
        "7. Re-render widgets with new constraints"
      ],

      "flow_005_layer_toggle": [
        "1. User toggles metric layer",
        "2. Update dataLayers state",
        "3. Re-render chart with new layer configuration",
        "4. Maintain zoom/pan state if possible"
      ],

      "flow_006_export": [
        "1. User clicks export button",
        "2. Show export configuration modal",
        "3. User selects format and scope",
        "4. Generate export file (client-side or server-side)",
        "5. Trigger download",
        "6. Log export event for audit"
      ]
    },

    "responsive_breakpoints": {
      "mobile": "< 768px",
      "tablet": "768px - 1279px", 
      "desktop": "1280px - 1919px",
      "wide": ">= 1920px"
    }
  },

  "component_specifications": {
    "component_001_global_kpi_header": {
      "component_name": "GlobalKPIHeader",
      "file_path": "src/components/assets-analytics/GlobalKPIHeader.tsx",
      
      "purpose": "Display fleet-level health indicators that update based on current filter scope",
      
      "props_interface": {
        "filteredAssets": "Asset[]",
        "loading": "boolean",
        "onKPIClick": "(kpiType: KPIType) => void"
      },

      "kpi_cards": [
        {
          "id": "total_assets",
          "label": "Total Assets",
          "calculation": "filteredAssets.length",
          "icon": "Database",
          "color": "neutral",
          "clickable": false
        },
        {
          "id": "operational",
          "label": "Operational",
          "calculation": "filteredAssets.filter(a => a.status === 'OK').length",
          "icon": "CheckCircle",
          "color": "success",
          "clickable": true,
          "click_action": "Filter to show only operational assets"
        },
        {
          "id": "warning",
          "label": "Warning", 
          "calculation": "filteredAssets.filter(a => a.status === 'Warning').length",
          "icon": "AlertTriangle",
          "color": "warning",
          "clickable": true,
          "click_action": "Filter to show only warning assets"
        },
        {
          "id": "critical",
          "label": "Critical",
          "calculation": "filteredAssets.filter(a => a.status === 'Critical').length",
          "icon": "XCircle",
          "color": "danger",
          "clickable": true,
          "click_action": "Filter to show only critical assets"
        },
        {
          "id": "active_alarms",
          "label": "Active Alarms",
          "calculation": "filteredAssets.reduce((sum, a) => sum + a.activeAlarms, 0)",
          "icon": "Bell",
          "color": "danger",
          "clickable": true,
          "click_action": "Navigate to Alarm View with current filter context"
        },
        {
          "id": "fleet_health",
          "label": "Fleet Health",
          "calculation": "Average of most recent health indicators",
          "icon": "Activity",
          "color": "info",
          "display_format": "Percentage with trend arrow",
          "trend_calculation": "Compare to previous period average",
          "clickable": false
        }
      ],

      "layout": {
        "desktop": "Grid with 6 columns (one card per column)",
        "tablet": "Grid with 3 columns (2 rows)",
        "mobile": "Grid with 2 columns (3 rows)"
      },

      "styling": {
        "container": "bg-white dark:bg-gray-800 shadow-sm rounded-lg p-4 mb-6",
        "grid": "grid grid-cols-6 tablet:grid-cols-3 mobile:grid-cols-2 gap-4",
        "card": "flex flex-col items-center justify-center p-4 rounded-md border border-gray-200 hover:border-gray-300 transition-all",
        "card_clickable": "cursor-pointer hover:shadow-md",
        "icon": "w-8 h-8 mb-2",
        "label": "text-sm text-gray-600 dark:text-gray-400",
        "value": "text-3xl font-bold",
        "trend": "text-sm flex items-center gap-1 mt-1"
      },

      "behavior": {
        "update_trigger": "filteredAssets prop change",
        "loading_state": "Skeleton loaders for each card",
        "click_handling": "Call onKPIClick with kpiType if clickable",
        "animation": "Fade-in on mount, number count-up animation on update"
      },

      "accessibility": {
        "card_role": "button for clickable cards, article for non-clickable",
        "aria_label": "Descriptive label for each card",
        "keyboard_navigation": "Tab through clickable cards, Enter to activate"
      },

      "code_structure": {
        "imports": [
          "React, useMemo from 'react'",
          "Icons from 'lucide-react'",
          "Card components from '@/components/ui/card'",
          "Skeleton from '@/components/ui/skeleton'"
        ],
        "main_component": "Functional component with TypeScript",
        "sub_components": [
          "KPICard - renders individual KPI card",
          "TrendIndicator - renders trend arrow and percentage"
        ],
        "hooks_used": [
          "useMemo for KPI calculations to prevent unnecessary re-renders"
        ]
      }
    },

    "component_002_filter_context_bar": {
      "component_name": "FilterContextBar",
      "file_path": "src/components/assets-analytics/FilterContextBar.tsx",

      "purpose": "Define and communicate current analysis scope, manage filters and comparison mode",

      "props_interface": {
        "filters": "GlobalFilters",
        "comparisonMode": "'single' | 'multi'",
        "onFiltersChange": "(filters: GlobalFilters) => void",
        "onComparisonModeChange": "(mode: 'single' | 'multi') => void",
        "assetTypeOptions": "AssetType[]",
        "areaStationOptions": "AreaStation[]"
      },

      "filter_components": [
        {
          "id": "asset_type_filter",
          "type": "multi-select",
          "label": "Asset Type",
          "component": "MultiSelectDropdown",
          "options": "assetTypeOptions",
          "display_format": "Checkboxes with asset type icons",
          "default": "All selected",
          "behavior": "Update filters.assetType on change"
        },
        {
          "id": "time_range_filter",
          "type": "date-range-picker",
          "label": "Time Range",
          "component": "DateRangePicker",
          "presets": ["Last 24h", "Last 7d", "Last 30d", "Last 90d", "Custom"],
          "default": "Last 7d",
          "behavior": "Update filters.timeRange on change"
        },
        {
          "id": "status_filter",
          "type": "multi-select",
          "label": "Status",
          "component": "CheckboxGroup",
          "options": ["OK", "Warning", "Critical"],
          "default": "All selected",
          "behavior": "Update filters.status on change"
        },
        {
          "id": "area_station_filter",
          "type": "hierarchical-select",
          "label": "Area / Station",
          "component": "HierarchicalSelect",
          "options": "areaStationOptions",
          "searchable": true,
          "default": "All",
          "behavior": "Update filters.areaStation on change"
        },
        {
          "id": "alarm_severity_filter",
          "type": "multi-select",
          "label": "Alarm Severity",
          "component": "MultiSelectDropdown",
          "options": ["Critical", "Minor", "No alarms"],
          "default": "All",
          "behavior": "Update filters.alarmSeverity on change"
        }
      ],

      "comparison_mode_toggle": {
        "component": "SegmentedControl",
        "position": "Right side of filter bar",
        "options": [
          {
            "value": "single",
            "label": "Single Asset",
            "icon": "User",
            "tooltip": "Compare multiple movements for one asset"
          },
          {
            "value": "multi",
            "label": "Multi-Asset",
            "icon": "Users",
            "tooltip": "Compare same movement across multiple assets"
          }
        ],
        "default": "single",
        "behavior": "Call onComparisonModeChange on toggle, show confirmation if selection will be cleared"
      },

      "active_filters_display": {
        "component": "FilterChips",
        "position": "Below filter controls",
        "display_logic": "Show chip for each active filter (excluding 'All' selections)",
        "chip_format": "FilterLabel: Value(s)",
        "remove_action": "Click X to remove individual filter",
        "clear_all_button": "Clear All Filters button shown when any filter active"
      },

      "layout": {
        "desktop": "Horizontal flex layout with filters on left, mode toggle on right",
        "tablet": "Wrap filters to 2 rows if needed",
        "mobile": "Stack filters vertically, mode toggle at top"
      },

      "styling": {
        "container": "bg-white dark:bg-gray-800 shadow-sm rounded-lg p-4 mb-4 sticky top-0 z-10",
        "filters_row": "flex flex-wrap gap-4 items-center",
        "filter_component": "min-w-[200px]",
        "mode_toggle": "ml-auto",
        "chips_row": "flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-200"
      },

      "behavior": {
        "filter_change": "Debounce filter updates by 300ms to prevent excessive re-renders",
        "mode_change": "Show confirmation dialog if switching mode will clear current selection",
        "url_sync": "Sync filter state with URL query parameters",
        "persistence": "Save filter preferences to localStorage"
      },

      "accessibility": {
        "filter_labels": "Proper label association with controls",
        "keyboard_navigation": "Tab through filters, Arrow keys within dropdowns",
        "screen_reader": "Announce filter changes and active filter count"
      },

      "code_structure": {
        "imports": [
          "React, useState, useEffect, useCallback from 'react'",
          "Filter components from '@/components/ui'",
          "Icons from 'lucide-react'",
          "useDebounce from '@/hooks/useDebounce'",
          "useQueryParams from '@/hooks/useQueryParams'"
        ],
        "state_management": "Local state for filter UI, emit changes via onFiltersChange",
        "sub_components": [
          "FilterChip - individual filter chip",
          "ClearFiltersButton - clear all button"
        ]
      }
    },

    "component_003_asset_table": {
      "component_name": "AssetTable",
      "file_path": "src/components/assets-analytics/AssetTable.tsx",

      "purpose": "Primary asset selection interface with virtualized table for 1000+ assets",

      "props_interface": {
        "assets": "Asset[]",
        "selectedAssetIds": "string[]",
        "comparisonMode": "'single' | 'multi'",
        "greyedOutAssetIds": "string[]",
        "onSelectionChange": "(assetIds: string[]) => void",
        "onAssetClick": "(assetId: string) => void",
        "loading": "boolean"
      },

      "column_definitions": [
        {
          "id": "selection",
          "header": "Checkbox for select all",
          "cell": "Checkbox (radio in single mode, checkbox in multi mode)",
          "width": 40,
          "sticky": "left",
          "sortable": false,
          "behavior": "Single-select in single mode, multi-select in multi mode"
        },
        {
          "id": "assetName",
          "header": "Asset Name / ID",
          "accessor": "name",
          "width": 180,
          "sticky": "left after selection",
          "sortable": true,
          "filterable": true,
          "cell_render": "Bold text, clickable, shows icon for asset type",
          "click_action": "Select asset and scroll to it if needed"
        },
        {
          "id": "type",
          "header": "Type",
          "accessor": "type",
          "width": 120,
          "sortable": true,
          "filterable": true,
          "cell_render": "Icon + text label with type-specific color",
          "filter_type": "Multi-select dropdown"
        },
        {
          "id": "areaStation",
          "header": "Area / Station",
          "accessor": "location",
          "width": 150,
          "sortable": true,
          "filterable": true,
          "cell_render": "Hierarchical display (Area > Station)",
          "filter_type": "Hierarchical search"
        },
        {
          "id": "status",
          "header": "Status",
          "accessor": "status",
          "width": 100,
          "sortable": true,
          "filterable": true,
          "cell_render": "Status badge (OK=green, Warning=amber, Critical=red)",
          "filter_type": "Multi-select checkboxes"
        },
        {
          "id": "healthIndicator",
          "header": "Health Indicator",
          "accessor": "healthIndicator",
          "width": 120,
          "sortable": true,
          "filterable": true,
          "cell_render": "Percentage bar with color gradient based on value",
          "filter_type": "Range slider",
          "tooltip": "Shows calculation timestamp on hover"
        },
        {
          "id": "alarmStatus",
          "header": "Alarm Status",
          "accessor": "activeAlarms",
          "width": 120,
          "sortable": true,
          "filterable": true,
          "cell_render": "Severity badge with count (e.g., '3 Critical')",
          "click_action": "Navigate to Alarm Detail View for this asset",
          "filter_type": "Multi-select dropdown"
        },
        {
          "id": "lastActivity",
          "header": "Last Activity",
          "accessor": "lastActivityTimestamp",
          "width": 140,
          "sortable": true,
          "filterable": true,
          "cell_render": "Relative time (e.g., '2h ago')",
          "tooltip": "Shows absolute timestamp on hover",
          "filter_type": "Date range"
        },
        {
          "id": "rNumber",
          "header": "R Number",
          "accessor": "rNumber",
          "width": 120,
          "sortable": true,
          "filterable": true,
          "searchable": true,
          "cell_render": "Monospace text",
          "filter_type": "Text search"
        },
        {
          "id": "ipAddress",
          "header": "IP Address",
          "accessor": "ipAddress",
          "width": 140,
          "sortable": true,
          "filterable": true,
          "searchable": true,
          "cell_render": "Monospace text with copy button",
          "filter_type": "Text search"
        },
        {
          "id": "actions",
          "header": "Actions",
          "width": 80,
          "sticky": "right",
          "sortable": false,
          "cell_render": "Three-dot menu button",
          "menu_items": [
            "View details",
            "View on map",
            "View alarms",
            "Export data",
            "Set as reference"
          ]
        }
      ],

      "table_features": {
        "virtualization": {
          "enabled": true,
          "library": "TanStack Table Virtual",
          "estimated_row_height": 48,
          "overscan": 10,
          "purpose": "Handle 1000+ assets smoothly"
        },

        "sorting": {
          "enabled": true,
          "multi_column": true,
          "default_sort": { "column": "assetName", "direction": "asc" },
          "sort_indicator": "Arrow icon in column header",
          "behavior": "Click header to sort, shift+click for multi-column"
        },

        "filtering": {
          "column_filters": true,
          "global_search": {
            "enabled": true,
            "position": "Top-right of table",
            "search_columns": ["assetName", "rNumber", "ipAddress", "areaStation"],
            "debounce": 300,
            "placeholder": "Search assets..."
          },
          "filter_ui": "Column header filter icon, click to open filter popover"
        },

        "selection": {
          "single_mode_behavior": {
            "selection_type": "Radio button behavior",
            "on_select": "Deselect previous, select new, grey out all others",
            "visual_feedback": "Selected row highlighted with primary color background"
          },
          "multi_mode_behavior": {
            "selection_type": "Checkbox behavior",
            "select_all": "Header checkbox selects all visible (filtered) assets",
            "bulk_limit_warning": "Show warning if more than 10 assets selected",
            "visual_feedback": "Selected rows highlighted"
          }
        },

        "greying_out": {
          "trigger": "greyedOutAssetIds prop",
          "visual_treatment": "50% opacity, not-allowed cursor, disabled checkbox",
          "tooltip": "Explains why asset is greyed out",
          "examples": [
            "Single mode: 'Switch to Multi-Asset mode to select multiple assets'",
            "No movement data: 'No movement data available for selected time range'"
          ]
        },

        "column_customization": {
          "show_hide_columns": "Gear menu to toggle column visibility",
          "reorder_columns": "Drag column headers to reorder",
          "resize_columns": "Drag column divider to resize",
          "save_preferences": "Auto-save to localStorage"
        },

        "pagination": {
          "type": "Infinite scroll (virtualized) or traditional pagination",
          "page_size_options": [50, 100, 200, 500],
          "default_page_size": 100,
          "total_count_display": "Showing X-Y of Z assets"
        },

        "export": {
          "button_position": "Top-right toolbar",
          "formats": ["CSV", "Excel"],
          "scope_options": ["Selected assets", "Filtered assets", "All assets"]
        }
      },

      "layout": {
        "desktop": "Full table with all columns visible, horizontal scroll if needed",
        "tablet": "Horizontal scroll enabled, sticky first column",
        "mobile": "Transform to card-based list view showing key columns only"
      },

      "styling": {
        "container": "bg-white dark:bg-gray-800 shadow-sm rounded-lg overflow-hidden mb-6",
        "toolbar": "flex justify-between items-center p-4 border-b border-gray-200",
        "table": "w-full border-collapse",
        "header_row": "bg-gray-50 dark:bg-gray-700 border-b border-gray-200",
        "header_cell": "px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300",
        "body_row": "border-b border-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors",
        "body_row_selected": "bg-blue-50 dark:bg-blue-900/20",
        "body_row_greyed": "opacity-50 cursor-not-allowed",
        "body_cell": "px-4 py-3 text-sm text-gray-900 dark:text-gray-100",
        "sticky_column": "sticky bg-white dark:bg-gray-800 z-10"
      },

      "behavior": {
        "selection_change": "Call onSelectionChange with new array of selected asset IDs",
        "row_click": "Select asset (respecting single/multi mode)",
        "checkbox_click": "Toggle selection without triggering row click",
        "action_menu_click": "Open action menu, trigger respective action",
        "performance": "Virtualization ensures 60fps scrolling with 1000+ rows"
      },

      "accessibility": {
        "table_role": "grid role with row and gridcell roles",
        "column_headers": "th elements with proper scope",
        "keyboard_navigation": "Arrow keys to navigate cells, Space to select, Enter to activate",
        "screen_reader": "Announce row selection and total count",
        "focus_management": "Visible focus indicators, focus trap in action menus"
      },

      "empty_states": {
        "no_assets": {
          "condition": "assets.length === 0 && !loading",
          "display": "Empty state illustration with message 'No assets found'",
          "action": "Clear filters button if filters active"
        },
        "loading": {
          "condition": "loading === true",
          "display": "Skeleton rows (10 rows) with loading animation"
        },
        "no_filtered_results": {
          "condition": "filteredAssets.length === 0 && assets.length > 0",
          "display": "Message 'No assets match your filters'",
          "action": "Clear filters button"
        }
      },

      "code_structure": {
        "imports": [
          "React, useMemo, useCallback from 'react'",
          "useReactTable, getCoreRowModel, getSortedRowModel, getFilteredRowModel from '@tanstack/react-table'",
          "useVirtualizer from '@tanstack/react-virtual'",
          "Table components from '@/components/ui/table'",
          "Icons from 'lucide-react'",
          "Badge from '@/components/ui/badge'"
        ],
        "table_setup": "Configure TanStack Table with column definitions, data, state",
        "virtualization_setup": "Configure virtualizer with table row count and estimated size",
        "sub_components": [
          "TableToolbar - search, export, column customization",
          "TableHeader - sortable column headers with filter icons",
          "TableRow - virtualized row component",
          "ActionMenu - dropdown menu for row actions"
        ],
        "performance_optimizations": [
          "useMemo for column definitions and filtered data",
          "useCallback for event handlers",
          "React.memo for row components",
          "Virtualization for large datasets"
        ]
      }
    },

    "component_004_generic_curve_widget": {
      "component_name": "GenericCurveWidget",
      "file_path": "src/components/assets-analytics/GenericCurveWidget.tsx",

      "purpose": "Unified movement-level analytical engine with typed data rendering, layer management, and mode-aware constraints",

      "props_interface": {
        "selectedAssets": "Asset[]",
        "selectedMovements": "Movement[]",
        "comparisonMode": "'single' | 'multi'",
        "enabledMetrics": "string[]",
        "onMetricsChange": "(metrics: string[]) => void",
        "thresholdVisible": "boolean",
        "onThresholdVisibleChange": "(visible: boolean) => void",
        "referenceCurve": "ReferenceCurve | null",
        "onReferenceCurveChange": "(curve: ReferenceCurve | null) => void"
      },

      "widget_layout": {
        "structure": "Three-panel layout: Left (20%), Center (60%), Right (20%)",
        
        "left_panel": {
          "sections": [
            {
              "id": "asset_selector",
              "label": "Selected Assets",
              "content": "List of selected assets from table",
              "single_mode": "Shows single asset name",
              "multi_mode": "Shows list of assets with movement dropdown per asset",
              "interaction": "Click to deselect (returns to table)"
            },
            {
              "id": "movement_selector",
              "label": "Movements",
              "single_mode": {
                "display": "Multi-select list of movements",
                "format": "Checkbox list with date/time and duration",
                "sort": "Reverse chronological",
                "limit_warning": "Show warning if more than 8 movements selected"
              },
              "multi_mode": {
                "display": "Dropdown per asset in asset list",
                "format": "Single-select dropdown",
                "enforcement": "Strictly one movement per asset",
                "validation": "Disable additional selections if limit reached"
              }
            },
            {
              "id": "data_layers",
              "label": "Data Layers",
              "content": "Toggleable metric layers",
              "layers": [
                {
                  "id": "voltage",
                  "label": "Voltage",
                  "color": "#EF4444",
                  "available_for": ["PM", "SIG"],
                  "unavailable_tooltip": "Voltage not available for Track Circuits"
                },
                {
                  "id": "current",
                  "label": "Current",
                  "color": "#3B82F6",
                  "available_for": ["PM", "SIG"],
                  "unavailable_tooltip": "Current not available for Track Circuits"
                },
                {
                  "id": "position",
                  "label": "Position",
                  "color": "#10B981",
                  "available_for": ["PM"],
                  "unavailable_tooltip": "Position only available for Point Machines"
                },
                {
                  "id": "rms",
                  "label": "RMS",
                  "color": "#8B5CF6",
                  "available_for": ["PM", "TC"],
                  "unavailable_tooltip": "RMS not available for Signals"
                },
                {
                  "id": "health_indicator",
                  "label": "Health Indicator",
                  "color": "#F59E0B",
                  "available_for": ["PM", "SIG", "TC"],
                  "unavailable_tooltip": null
                },
                {
                  "id": "thresholds",
                  "label": "Thresholds",
                  "color": "#EF4444",
                  "available_for": ["SIG"],
                  "unavailable_tooltip": "Thresholds only available for Signals",
                  "sub_options": ["Upper Threshold", "Lower Threshold"]
                },
                {
                  "id": "reconstruction_error",
                  "label": "Reconstruction Error",
                  "color": "#F97316",
                  "available_for": ["PM", "SIG", "TC"],
                  "display_mode_selector": {
                    "options": ["Curve", "Points"],
                    "default": "Points"
                  }
                }
              ],
              "common_unit_enforcement": {
                "trigger": "Multi-asset mode AND multiple assets selected",
                "behavior": "If voltage selected for one asset, grey out all non-voltage metrics",
                "visual": "Greyed out metrics with tooltip explaining common unit requirement"
              }
            },
            {
              "id": "reference_curve",
              "label": "Reference Curve",
              "toggle": "Checkbox to enable",
              "source_selector": {
                "type": "Dropdown",
                "options": [
                  "Select from movement history",
                  "Use reference asset movement",
                  "Upload custom reference"
                ]
              },
              "display": "Dashed line overlay on graph"
            }
          ]
        },

        "center_panel": {
          "component": "MultiLineCurveGraph",
          "chart_library": "Recharts or Chart.js",
          
          "axes": {
            "x_axis": {
              "label": "Time (seconds)",
              "type": "linear",
              "domain": "Auto-adjusted based on movement duration",
              "grid": true
            },
            "y_axis_primary": {
              "label": "Dynamic based on active metric(s)",
              "type": "linear",
              "domain": "Auto-adjusted, supports negative values if RMS for TC",
              "grid": true
            },
            "y_axis_secondary": {
              "enabled": "Optional for dual-axis if needed",
              "position": "right"
            }
          },

          "curve_rendering": {
            "line_style": "Solid for data, dashed for reference",
            "line_width": 2,
            "point_markers": "Enabled for reconstruction error points mode",
            "colors": "From metric type definitions, user-customizable",
            "opacity": 1,
            "legend": {
              "position": "bottom",
              "interactive": true,
              "click_behavior": "Toggle curve visibility"
            }
          },

          "threshold_rendering": {
            "condition": "thresholdVisible && asset type is Signal",
            "display": "Horizontal dashed lines",
            "color": "Red (#EF4444) with 70% opacity",
            "labels": "Threshold value on y-axis",
            "editable": {
              "enabled": "If user has edit permission",
              "interaction": "Double-click threshold line to edit value",
              "validation": "Upper > Lower, within valid range",
              "save": "Update threshold in backend, refresh graph"
            }
          },

          "interactions": {
            "zoom": {
              "enabled": true,
              "method": "Mouse wheel or pinch gesture",
              "constraint": "X-axis only or both axes",
              "reset": "Reset zoom button in toolbar"
            },
            "pan": {
              "enabled": true,
              "method": "Click and drag",
              "constraint": "Works only when zoomed in"
            },
            "tooltip": {
              "enabled": true,
              "trigger": "Hover over curve",
              "content": [
                "Time value",
                "Metric value(s)",
                "Asset name if multi-asset",
                "Movement timestamp"
              ],
              "style": "Dark background, white text, rounded corners"
            },
            "crosshair": {
              "enabled": true,
              "style": "Vertical line following mouse"
            }
          },

          "visual_clarity_rules": {
            "max_curves": 8,
            "warning_threshold": 6,
            "warning_message": "Too many curves may reduce readability. Consider reducing selection.",
            "color_distinctness": "Ensure sufficient contrast between curve colors",
            "legend_grouping": "Group by asset in multi-asset mode, by movement in single mode"
          },

          "empty_state": {
            "condition": "No movements selected",
            "display": "Message: 'Select movements from the left panel to view curves'",
            "illustration": "Empty graph placeholder"
          },

          "loading_state": {
            "condition": "Movement data loading",
            "display": "Skeleton graph with loading spinner",
            "message": "Loading movement data..."
          },

          "error_state": {
            "condition": "Error loading movement data",
            "display": "Error icon with message",
            "action": "Retry button"
          }
        },

        "right_panel": {
          "sections": [
            {
              "id": "asset_info",
              "label": "Asset Information",
              "content": [
                "Asset name/ID",
                "Asset type with icon",
                "Location (Area > Station)",
                "Current status badge",
                "Last activity timestamp"
              ],
              "update_trigger": "Asset selection change"
            },
            {
              "id": "movement_info",
              "label": "Movement Information",
              "content": [
                "Movement timestamp",
                "Duration",
                "Status (success/failure)",
                "Operator or trigger"
              ],
              "multi_movement_display": "Summary stats if multiple movements",
              "update_trigger": "Movement selection change"
            },
            {
              "id": "active_alerts",
              "label": "Active Alerts",
              "content": "List of active alarms for selected asset(s)",
              "item_format": "Severity badge + alert message",
              "click_action": "Navigate to Alarm Detail View",
              "empty_state": "No active alerts"
            },
            {
              "id": "health_kpis",
              "label": "Health KPIs",
              "metrics": [
                {
                  "label": "Health Indicator",
                  "value": "Most recent health score",
                  "display": "Percentage with trend arrow",
                  "trend": "Compare to previous movement or period average"
                },
                {
                  "label": "MTBF",
                  "value": "Mean time between failures",
                  "display": "Days or hours"
                },
                {
                  "label": "Movement Count",
                  "value": "Count in selected time range",
                  "display": "Number"
                }
              ]
            },
            {
              "id": "drift_detection",
              "label": "Drift Insights",
              "content": "AI/rule-based drift detection results",
              "item_format": "Icon + severity + message",
              "example": "Warning: Increasing current trend detected over last 30 days",
              "click_action": "Expand to show detailed drift analysis"
            },
            {
              "id": "configuration",
              "label": null,
              "content": "Gear icon button",
              "click_action": "Open widget configuration modal",
              
              "configuration_modal": {
                "title": "Curve Widget Settings",
                "tabs": [
                  {
                    "label": "Display",
                    "controls": [
                      { "type": "slider", "label": "Line width", "range": [1, 5], "default": 2 },
                      { "type": "toggle", "label": "Show grid lines", "default": true },
                      { "type": "toggle", "label": "Show legend", "default": true },
                      { "type": "toggle", "label": "Show tooltips", "default": true }
                    ]
                  },
                  {
                    "label": "Metrics",
                    "controls": [
                      { "type": "color-picker", "label": "Voltage color", "default": "#EF4444" },
                      { "type": "color-picker", "label": "Current color", "default": "#3B82F6" },
                      { "type": "select", "label": "Y-axis range", "options": ["Auto", "Manual"], "default": "Auto" }
                    ]
                  },
                  {
                    "label": "Thresholds",
                    "available_for": "Signals only",
                    "controls": [
                      { "type": "number", "label": "Upper threshold", "unit": "V or A" },
                      { "type": "number", "label": "Lower threshold", "unit": "V or A" },
                      { "type": "color-picker", "label": "Threshold color", "default": "#EF4444" },
                      { "type": "toggle", "label": "Show thresholds", "default": true }
                    ]
                  },
                  {
                    "label": "Export",
                    "controls": [
                      { "type": "select", "label": "Export format", "options": ["CSV", "Excel", "JSON"], "default": "CSV" },
                      { "type": "select", "label": "Export scope", "options": ["Visible data", "All selected"], "default": "Visible data" },
                      { "type": "toggle", "label": "Include metadata", "default": true },
                      { "type": "button", "label": "Download", "action": "Trigger export" }
                    ]
                  }
                ],
                "actions": {
                  "save": "Save configuration to user preferences",
                  "reset": "Reset to default settings",
                  "cancel": "Close without saving"
                }
              }
            }
          ]
        }
      },

      "mode_specific_behaviors": {
        "single_asset_mode": {
          "asset_selection": "Show single selected asset name in left panel",
          "movement_selection": "Multi-select list of movements",
          "data_layers": "Mixed units allowed (e.g., voltage + current simultaneously)",
          "graph_legend": "Grouped by movement (e.g., 'Movement 1 - Voltage', 'Movement 1 - Current')",
          "use_case": "Compare how same asset behaved across different movements"
        },

        "multi_asset_mode": {
          "asset_selection": "List of selected assets with movement dropdown per asset",
          "movement_selection": "Single-select dropdown per asset, strictly one movement each",
          "data_layers": "Common unit enforced - if voltage selected, only voltage available for all assets",
          "graph_legend": "Grouped by asset (e.g., 'Asset A - Voltage', 'Asset B - Voltage')",
          "use_case": "Compare how different assets behaved in same context"
        }
      },

      "greying_out_implementation": {
        "rules": [
          {
            "condition": "Single asset mode active",
            "target": "All assets except selected in left panel asset list",
            "visual": "50% opacity, disabled",
            "tooltip": "Switch to Multi-Asset mode to select multiple assets"
          },
          {
            "condition": "Multi-asset mode + voltage selected for one asset",
            "target": "All non-voltage metric toggles",
            "visual": "50% opacity, disabled checkboxes",
            "tooltip": "Only common units can be compared in multi-asset mode"
          },
          {
            "condition": "Multi-asset mode + one movement selected for asset",
            "target": "Other movements in that asset's dropdown",
            "visual": "Disabled dropdown options",
            "tooltip": "Only one movement per asset allowed in multi-asset mode"
          },
          {
            "condition": "Metric not available for selected asset type",
            "target": "Metric toggle (e.g., Position for Signals)",
            "visual": "50% opacity, disabled checkbox",
            "tooltip": "Position not available for Signals"
          },
          {
            "condition": "User lacks threshold edit permission",
            "target": "Threshold value input fields",
            "visual": "Read-only, greyed out",
            "tooltip": "You do not have permission to edit thresholds"
          }
        ]
      },

      "data_typing_system": {
        "purpose": "Automatic rendering adaptation based on metric type metadata",
        "implementation": {
          "metric_definitions": "Centralized constant defining each metric type with unit, axis label, color, supports_negative flag",
          "incoming_data_structure": "Each data point tagged with metricType: 'voltage' | 'current' | 'position' | 'rms' | 'health_indicator' | 'reconstruction_error'",
          "rendering_logic": "Switch on metricType to determine axis configuration, color, display format",
          "example": "If metricType === 'rms' && assetType === 'TC', enable negative y-axis values"
        }
      },

      "performance_optimization": {
        "data_downsampling": "For movements with >10,000 data points, downsample to ~1,000 points for display",
        "lazy_rendering": "Only render visible portion of graph, lazy load on zoom/pan",
        "debounced_updates": "Debounce layer toggle changes by 100ms",
        "memoization": "Memoize expensive calculations like data transformations",
        "web_workers": "Use web workers for data processing if available"
      },

      "accessibility": {
        "keyboard_navigation": "Tab through left panel controls, arrow keys within lists",
        "screen_reader": "Announce layer changes, asset/movement selection changes",
        "focus_management": "Visible focus indicators, focus trap in modals",
        "aria_labels": "All interactive elements have descriptive labels"
      },

      "code_structure": {
        "imports": [
          "React, useState, useEffect, useMemo, useCallback from 'react'",
          "Recharts components (LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer)",
          "UI components from '@/components/ui'",
          "Icons from 'lucide-react'",
          "useMovementData from '@/hooks/useMovementData'",
          "METRIC_DEFINITIONS from '@/constants/metricTypes'"
        ],
        "main_component": "GenericCurveWidget - orchestrates three panels",
        "sub_components": [
          "LeftPanel - asset, movement, layer selection",
          "CenterPanel - graph rendering",
          "RightPanel - contextual insights",
          "ConfigurationModal - settings dialog",
          "ThresholdEditor - inline threshold editing",
          "ExportDialog - export configuration"
        ],
        "custom_hooks": [
          "useGreyingRules - compute greyed out items based on mode and selection",
          "useChartData - transform movement data to chart-ready format",
          "useCommonUnitEnforcement - enforce common unit rule in multi-asset mode"
        ],
        "state_management": "Local state for UI, Redux/Zustand for selections and preferences"
      }
    },

    "component_005_macro_statistics_widget": {
      "component_name": "MacroStatisticsWidget",
      "file_path": "src/components/assets-analytics/MacroStatisticsWidget.tsx",

      "purpose": "Long-term trend analysis widget showing time-stamp-based evolution curves for macro-level metrics",

      "props_interface": {
        "selectedAssets": "Asset[]",
        "selectedMetric": "MacroMetricType",
        "onMetricChange": "(metric: MacroMetricType) => void",
        "timeRange": "{ start: Date, end: Date }",
        "aggregationLevel": "'raw' | 'daily' | 'weekly' | 'monthly'",
        "onAggregationChange": "(level: AggregationLevel) => void"
      },

      "supported_metrics": [
        {
          "id": "movement_duration",
          "label": "Movement Duration",
          "unit": "seconds",
          "y_axis_label": "Duration (s)",
          "chart_type": "line",
          "calculation": "End timestamp - start timestamp per movement",
          "use_case": "Track if movements slowing down over time"
        },
        {
          "id": "health_indicator",
          "label": "Health Indicator",
          "unit": "score (0-100)",
          "y_axis_label": "Health Score",
          "chart_type": "line",
          "calculation": "Post-movement health score from CBM model",
          "use_case": "Track asset health evolution and degradation",
          "thresholds": {
            "warning": 70,
            "critical": 50,
            "display": "Horizontal dashed lines on chart"
          }
        },
        {
          "id": "energy_consumption",
          "label": "Energy Consumption",
          "unit": "joules",
          "y_axis_label": "Energy (J)",
          "chart_type": "line",
          "calculation": "Integral of power over movement duration",
          "use_case": "Identify energy efficiency trends"
        },
        {
          "id": "reconstruction_error",
          "label": "Reconstruction Error",
          "unit": "error value",
          "y_axis_label": "Reconstruction Error",
          "chart_type": "line",
          "calculation": "CBM model reconstruction error per movement",
          "use_case": "Track model accuracy and behavioral drift"
        },
        {
          "id": "movement_count",
          "label": "Movement Count",
          "unit": "count",
          "y_axis_label": "Count",
          "chart_type": "bar",
          "calculation": "Number of movements per time period",
          "use_case": "Track operational activity patterns"
        }
      ],

      "widget_layout": {
        "structure": "Three-panel layout similar to curve widget",

        "left_panel": {
          "width": "20%",
          "sections": [
            {
              "id": "metric_selector",
              "label": "Select Metric",
              "component": "RadioGroup",
              "options": "supported_metrics",
              "default": "health_indicator",
              "behavior": "Single metric displayed at a time for clarity"
            },
            {
              "id": "asset_selector",
              "label": "Assets to Compare",
              "component": "CheckboxList",
              "source": "selectedAssets from table",
              "selection_type": "Multi-select",
              "limit": 10,
              "limit_warning": "Recommend max 5-10 assets for readability",
              "color_assignment": "Each asset assigned distinct color for trend line"
            },
            {
              "id": "time_range",
              "label": "Time Range",
              "component": "DateRangePicker",
              "linked_to": "Global time explorer",
              "presets": ["Last 7d", "Last 30d", "Last 90d", "Last 6mo", "Last year", "Custom"],
              "default": "Last 30d"
            },
            {
              "id": "aggregation",
              "label": "Aggregation",
              "component": "Select",
              "options": ["Raw data points", "Daily average", "Weekly average", "Monthly average"],
              "default": "Raw data points",
              "purpose": "Reduce noise for long time ranges"
            }
          ]
        },

        "center_panel": {
          "width": "60%",
          "component": "TimeSeriesTrendChart",
          "chart_library": "Recharts or Chart.js",

          "axes": {
            "x_axis": {
              "label": "Date/Time",
              "type": "time",
              "format": "Auto-adjusted (hours, days, weeks, months) based on time range",
              "grid": true
            },
            "y_axis": {
              "label": "Dynamic based on selected metric",
              "type": "linear",
              "domain": "Auto-adjusted based on data range",
              "grid": true
            }
          },

          "trend_lines": {
            "style": "Solid line connecting data points",
            "width": 2,
            "markers": "Visible circle markers at each data point",
            "colors": "Distinct color per asset from palette",
            "opacity": 1,
            "legend": {
              "position": "bottom",
              "interactive": true,
              "click_behavior": "Toggle asset visibility"
            }
          },

          "threshold_lines": {
            "condition": "selectedMetric === 'health_indicator'",
            "warning_threshold": {
              "value": 70,
              "color": "#F59E0B",
              "style": "dashed",
              "label": "Warning"
            },
            "critical_threshold": {
              "value": 50,
              "color": "#EF4444",
              "style": "dashed",
              "label": "Critical"
            }
          },

          "drift_detection_overlay": {
            "enabled": true,
            "detection_algorithm": "AI/rule-based drift detection",
            "visual_treatment": "Shaded region with annotation",
            "interaction": "Click region to see drift details in right panel",
            "example": "Highlight period where health dropped >10% in 7 days"
          },

          "interactions": {
            "zoom": "Mouse wheel or pinch to zoom time range",
            "pan": "Click and drag to pan along time axis",
            "tooltip": {
              "content": [
                "Date/time",
                "Metric value",
                "Asset name",
                "Movement count (if aggregated)"
              ]
            },
            "reset_view": "Reset zoom button in toolbar"
          },

          "empty_state": {
            "condition": "No data available",
            "display": "Message: 'No data available for selected metric and time range'",
            "action": "Expand time range or select different metric"
          },

          "loading_state": {
            "display": "Skeleton chart with loading spinner",
            "message": "Loading trend data..."
          }
        },

        "right_panel": {
          "width": "20%",
          "sections": [
            {
              "id": "summary_statistics",
              "label": "Summary Statistics",
              "content": [
                { "metric": "Mean", "calculation": "Average value across time range" },
                { "metric": "Median", "calculation": "Middle value" },
                { "metric": "Min", "calculation": "Minimum value with date" },
                { "metric": "Max", "calculation": "Maximum value with date" },
                { "metric": "Std Dev", "calculation": "Standard deviation" },
                { "metric": "Trend", "calculation": "Linear regression slope", "visual": "Arrow icon (up/down/flat)" }
              ],
              "display_format": "Label: Value",
              "updates": "When metric or asset selection changes"
            },
            {
              "id": "detected_drifts",
              "label": "Detected Drifts",
              "content": "List of detected performance drifts",
              "item_format": "Date range + drift description + severity",
              "example": "Jan 15-22: Health decreased 15% (Warning)",
              "click_action": "Zoom chart to drift region and highlight",
              "empty_state": "No drifts detected"
            },
            {
              "id": "anomalies",
              "label": "Anomalies",
              "content": "List of statistical outliers",
              "detection": "Values beyond 2 standard deviations from mean",
              "item_format": "Date + value + deviation",
              "click_action": "Zoom chart to anomaly",
              "empty_state": "No anomalies detected"
            },
            {
              "id": "asset_ranking",
              "label": "Asset Ranking",
              "content": "Rank assets by selected metric",
              "sort_options": ["Best to worst", "Worst to best"],
              "display_format": "Rank. Asset name - Average value",
              "example": "1. Asset A - 95%, 2. Asset B - 88%"
            }
          ]
        }
      },

      "multi_asset_comparison": {
        "overlay_display": "All selected assets' trend lines on same chart with distinct colors",
        "normalization": {
          "enabled": true,
          "toggle_position": "Left panel below aggregation selector",
          "options": [
            { "value": "none", "label": "None (raw values)" },
            { "value": "percentage", "label": "Percentage of max" },
            { "value": "zscore", "label": "Z-score normalization" }
          ],
          "default": "none",
          "use_case": "Compare assets with different scales"
        },
        "reference_baseline": {
          "enabled": true,
          "selector": "Dropdown to choose reference asset",
          "display": "Reference asset as solid line, others as dashed with +/- deviation values",
          "use_case": "Show deviation from reference/gold standard asset"
        }
      },

      "fleet_drift_detection": {
        "algorithm": "Compare each asset's trend to fleet average or reference asset",
        "trigger_conditions": [
          "Asset health drops >10% below fleet average",
          "Asset shows declining trend while fleet stable",
          "Asset value exceeds threshold for >3 consecutive data points"
        ],
        "visual_feedback": "Highlight diverging asset with warning icon in legend",
        "alert_generation": "Generate alert if drift exceeds configured threshold",
        "alert_routing": "Route to alarm system for operator notification"
      },

      "export_functionality": {
        "button_position": "Top-right toolbar",
        "formats": ["CSV", "Excel", "JSON"],
        "scope_options": [
          "Visible time range only",
          "Full dataset for selected metric and assets",
          "Include summary statistics"
        ],
        "filename_pattern": "macro_stats_[metric]_[date_range].csv"
      },

      "integration_with_time_explorer": {
        "bidirectional_sync": true,
        "behavior": "Changing time range in time explorer updates macro widget and vice versa",
        "use_case": "Correlate macro trends with specific events or maintenance activities logged in system"
      },

      "accessibility": {
        "keyboard_navigation": "Tab through controls, arrow keys within lists",
        "screen_reader": "Announce metric changes, trend descriptions, anomaly alerts",
        "chart_accessibility": "Provide data table alternative for screen readers"
      },

      "code_structure": {
        "imports": [
          "React, useState, useEffect, useMemo from 'react'",
          "Recharts components (LineChart, BarChart, Line, Bar, XAxis, YAxis, etc.)",
          "UI components from '@/components/ui'",
          "Icons from 'lucide-react'",
          "useMacroStatistics from '@/hooks/useMacroStatistics'",
          "MACRO_METRIC_DEFINITIONS from '@/constants/macroMetrics'"
        ],
        "main_component": "MacroStatisticsWidget",
        "sub_components": [
          "LeftPanel - metric, asset, time, aggregation selection",
          "CenterPanel - trend chart rendering",
          "RightPanel - statistics, drifts, anomalies, ranking",
          "DriftDetailsModal - detailed drift analysis"
        ],
        "custom_hooks": [
          "useDriftDetection - detect and annotate drifts",
          "useAnomalyDetection - detect statistical outliers",
          "useNormalization - normalize data for comparison"
        ]
      }
    },

    "component_006_map_view": {
      "component_name": "MapView",
      "file_path": "src/components/assets-analytics/MapView.tsx",

      "purpose": "Provide spatial context for asset distribution and status, synchronized with table selection",

      "props_interface": {
        "assets": "Asset[]",
        "selectedAssetIds": "string[]",
        "onSelectionChange": "(assetIds: string[]) => void",
        "onAssetClick": "(assetId: string) => void",
        "filters": "GlobalFilters"
      },

      "map_library": "Mapbox GL JS, Leaflet, or Google Maps",

      "features": {
        "asset_markers": {
          "icon": "Asset type-specific icon (PM, SIG, TC)",
          "color": "Status-based (green=OK, amber=warning, red=critical)",
          "size": "Scaled by importance or severity",
          "cluster": {
            "enabled": true,
            "zoom_threshold": "Cluster markers when zoomed out beyond threshold",
            "cluster_icon": "Circle with count badge",
            "cluster_color": "Aggregate status (worst status in cluster)",
            "click_behavior": "Zoom in to separate markers"
          }
        },

        "status_overlay": {
          "heatmap": {
            "enabled": "Optional toggle",
            "data": "Concentration of critical/warning assets",
            "color_gradient": "Green (OK) to red (critical)",
            "intensity": "Based on asset density and severity"
          },
          "boundary_highlighting": "Highlight area/station polygons with high alarm counts"
        },

        "interactions": {
          "click_marker": "Select asset (updates table selection and widgets)",
          "hover_marker": {
            "tooltip_content": [
              "Asset name",
              "Asset type",
              "Status badge",
              "Active alarm count",
              "Last activity"
            ]
          },
          "multi_select": {
            "method": "Shift+click or lasso selection tool",
            "behavior": "Select multiple assets, update table"
          },
          "zoom_controls": "Zoom in/out buttons + mouse wheel",
          "pan": "Click and drag to pan map"
        },

        "filtering": {
          "behavior": "Map respects global filters (asset type, status, etc.)",
          "visual_feedback": "Filtered-out assets hidden or greyed out on map"
        }
      },

      "synchronization_with_table": {
        "table_to_map": {
          "trigger": "Asset selected in table",
          "behavior": "Highlight corresponding marker, pan map to center on marker if out of view"
        },
        "map_to_table": {
          "trigger": "Marker selected on map",
          "behavior": "Highlight row in table, scroll table to show row if out of view"
        },
        "bidirectional": true,
        "state_sync": "Selection state shared via Redux/Zustand"
      },

      "view_toggle": {
        "component": "SegmentedControl",
        "position": "Above map/table area",
        "options": ["Table View", "Map View"],
        "default": "Table View",
        "behavior": "Toggle between rendering AssetTable or MapView component"
      },

      "layout": {
        "desktop": "Full-width map with controls overlay",
        "tablet": "Same as desktop",
        "mobile": "Full-screen map with floating controls"
      },

      "styling": {
        "container": "relative w-full h-[600px] rounded-lg overflow-hidden shadow-md",
        "controls": "absolute top-4 right-4 z-10 flex flex-col gap-2",
        "legend": "absolute bottom-4 left-4 z-10 bg-white p-3 rounded-md shadow-md",
        "tooltip": "absolute z-20 bg-gray-900 text-white p-2 rounded-md text-sm pointer-events-none"
      },

      "empty_state": {
        "condition": "No assets have location data",
        "display": "Message: 'No asset location data available'",
        "fallback": "Show table view instead"
      },

      "loading_state": {
        "display": "Map skeleton with loading spinner",
        "message": "Loading map..."
      },

      "accessibility": {
        "keyboard_navigation": "Tab to map, arrow keys to pan, +/- to zoom",
        "screen_reader": "Announce asset count, selected assets, zoom level changes",
        "alternative": "Provide table view as accessible alternative"
      },

      "code_structure": {
        "imports": [
          "React, useEffect, useRef, useState from 'react'",
          "mapboxgl from 'mapbox-gl' or Leaflet",
          "Icons from 'lucide-react'",
          "useAssetSelection from '@/hooks/useAssetSelection'"
        ],
        "map_initialization": "Initialize map on component mount with center and zoom",
        "marker_rendering": "Create marker for each asset, update on assets prop change",
        "event_handling": "Listen to marker click events, emit selection changes",
        "cleanup": "Remove map instance on component unmount"
      }
    }
  },

  "responsive_design_specifications": {
    "breakpoints": {
      "mobile": "0-767px",
      "tablet": "768px-1279px",
      "desktop": "1280px-1919px",
      "wide": "1920px+"
    },

    "layout_adjustments": {
      "mobile": {
        "global_kpi_header": "Grid 2 columns, 3 rows",
        "filter_context_bar": "Stack filters vertically, mode toggle at top",
        "asset_table": "Transform to card-based list view with key info only",
        "generic_curve_widget": {
          "layout": "Stack panels vertically (left, center, right)",
          "left_panel": "Collapsible accordion sections",
          "center_panel": "Full-width graph, reduced height",
          "right_panel": "Collapsible, default collapsed"
        },
        "macro_statistics_widget": "Same vertical stacking as curve widget",
        "map_view": "Full-screen with floating controls"
      },

      "tablet": {
        "global_kpi_header": "Grid 3 columns, 2 rows",
        "filter_context_bar": "Wrap filters to 2 rows",
        "asset_table": "Horizontal scroll enabled, sticky first column",
        "generic_curve_widget": {
          "layout": "Maintain three-panel, may reduce left/right panel width",
          "collapsible_panels": "Left and right panels collapsible to maximize graph space"
        },
        "macro_statistics_widget": "Same as generic curve widget",
        "map_view": "Full-width with sidebar controls"
      },

      "desktop": {
        "all_components": "Full desktop layout as specified in component specs"
      },

      "wide": {
        "all_components": "Maximize use of horizontal space, potentially larger graphs and more data visible"
      }
    },

    "touch_optimization": {
      "mobile_tablet": [
        "Increase touch target sizes to minimum 44x44px",
        "Add touch gestures (swipe, pinch-to-zoom) for graphs and map",
        "Use bottom sheet modals instead of centered modals for better thumb reach",
        "Sticky headers for tables with horizontal scroll"
      ]
    },

    "performance_for_mobile": [
      "Reduce initial data load (load fewer assets, paginate)",
      "Lazy load images and icons",
      "Use CSS transforms for animations (hardware accelerated)",
      "Minimize JavaScript bundle size with code splitting"
    ]
  },

  "user_interaction_flows": {
    "flow_001_basic_asset_analysis": {
      "steps": [
        "1. User lands on Assets Analytics page",
        "2. Page loads with default filters (all types, last 7 days, all statuses)",
        "3. Asset table displays filtered fleet",
        "4. User searches for specific asset in table search",
        "5. User clicks asset row to select it",
        "6. Asset selected, widgets below update to show empty state prompting movement selection",
        "7. User selects one or more movements in Generic Curve Widget left panel",
        "8. Curve graph renders with selected movement data",
        "9. User toggles data layers (voltage, current) to view metrics",
        "10. User zooms into specific region of curve for detailed inspection",
        "11. User clicks export button to download curve data as CSV"
      ]
    },

    "flow_002_multi_asset_comparison": {
      "steps": [
        "1. User applies filter to show only Point Machines",
        "2. User switches to Multi-Asset comparison mode",
        "3. User selects 3 assets from table (checkboxes)",
        "4. Asset table highlights selected rows",
        "5. Generic Curve Widget left panel shows 3 assets with movement dropdown per asset",
        "6. User selects one movement for each asset (same time period)",
        "7. User enables 'Voltage' data layer",
        "8. Common-unit enforcement greys out non-voltage layers",
        "9. Graph renders 3 voltage curves overlaid (one per asset)",
        "10. User identifies Asset B has anomalous voltage spike",
        "11. User clicks Asset B's action menu in table and selects 'View alarms'",
        "12. Navigate to Alarm Detail View for Asset B with context preserved"
      ]
    },

    "flow_003_long_term_trend_analysis": {
      "steps": [
        "1. User selects 5 similar assets from table",
        "2. User scrolls down to Macro-Statistics Widget",
        "3. User selects 'Health Indicator' metric",
        "4. User sets time range to 'Last 90 days'",
        "5. Trend chart renders showing health evolution for 5 assets",
        "6. User notices Asset C has declining health trend",
        "7. Drift detection highlights period where Asset C health dropped",
        "8. User clicks highlighted drift region",
        "9. Right panel shows drift details: 'Health decreased 15% in 7 days starting March 10'",
        "10. User clicks Asset C in table to view detailed movement curves",
        "11. User compares Asset C recent movements to reference curve from before drift",
        "12. User identifies increased current draw as likely cause",
        "13. User adds annotation or triggers maintenance work order (if integrated)"
      ]
    },

    "flow_004_threshold_management": {
      "steps": [
        "1. User filters to show only Signals",
        "2. User selects a Signal asset",
        "3. User selects a recent movement",
        "4. Generic Curve Widget renders voltage curve",
        "5. User toggles 'Thresholds' layer to visible",
        "6. Upper and lower threshold lines appear on graph",
        "7. User double-clicks upper threshold line to edit",
        "8. Inline input field appears with current value",
        "9. User enters new threshold value and saves",
        "10. Threshold line updates immediately on graph",
        "11. Backend API called to save new threshold",
        "12. Confirmation toast: 'Threshold updated successfully'",
        "13. Audit log records user, timestamp, old/new values"
      ]
    },

    "flow_005_navigation_from_map": {
      "steps": [
        "1. User viewing Map View (separate page or within Assets Analytics)",
        "2. User sees cluster of red (critical) markers in specific area",
        "3. User zooms in to separate markers",
        "4. User clicks marker for Asset X",
        "5. Context menu appears: 'View Details', 'View Analytics'",
        "6. User clicks 'View Analytics'",
        "7. Navigate to Assets Analytics page",
        "8. URL includes assetId parameter",
        "9. Page loads with Asset X pre-selected in table",
        "10. Widgets auto-populate with Asset X data",
        "11. User continues analysis from this context"
      ]
    },

    "flow_006_export_workflow": {
      "steps": [
        "1. User has selected 2 assets with 3 movements each in Single-Asset mode (or appropriate multi-asset setup)",
        "2. User has enabled voltage and current layers",
        "3. User clicks Export button in Generic Curve Widget toolbar",
        "4. Export configuration modal opens",
        "5. User selects format: Excel",
        "6. User selects scope: All selected movements",
        "7. User checks 'Include metadata' option",
        "8. User clicks Download button",
        "9. Excel file generated with sheets: 'Movement Data', 'Asset Metadata', 'Thresholds'",
        "10. File downloads to user's device: 'asset_X_movements_2024-03-15.xlsx'",
        "11. Export event logged for audit trail"
      ]
    }
  },

  "state_persistence_and_url_management": {
    "url_parameters": {
      "assetId": "Pre-select asset(s) by ID",
      "mode": "Set comparison mode ('single' or 'multi')",
      "timeRange": "Set time range filter",
      "filters": "Encode filter state",
      "view": "Set initial view ('table' or 'map')",
      "metrics": "Pre-enable specific metrics in curve widget"
    },

    "example_urls": [
      "/assets-analytics?assetId=PM12345&mode=single&timeRange=7d",
      "/assets-analytics?assetId=SIG001,SIG002,SIG003&mode=multi&metrics=voltage",
      "/assets-analytics?filters=type:PM,status:critical&view=map"
    ],

    "local_storage_persistence": {
      "user_preferences": {
        "table_column_visibility": "Persist which columns user has hidden",
        "table_column_order": "Persist user's custom column order",
        "default_comparison_mode": "Remember user's preferred mode",
        "chart_colors": "Persist custom color selections",
        "default_time_range": "Remember preferred time range"
      },
      "storage_key_pattern": "assets_analytics_[userId]_[preferenceType]"
    },

    "session_storage": {
      "navigation_context": "Store originating page/view for back navigation",
      "filter_state": "Temporarily store filter state during navigation",
      "scroll_position": "Restore scroll position when returning to page"
    }
  },

  "error_handling_and_edge_cases": {
    "api_errors": {
      "network_error": {
        "display": "Toast notification: 'Network error. Please check your connection and try again.'",
        "action": "Retry button",
        "logging": "Log error details to monitoring service"
      },
      "authorization_error": {
        "display": "Toast notification: 'You do not have permission to access this resource.'",
        "action": "Redirect to login or display contact admin message"
      },
      "data_not_found": {
        "display": "Empty state with message: 'No data found for selected asset/movement.'",
        "action": "Clear selection or choose different asset"
      },
      "server_error": {
        "display": "Error message: 'Server error occurred. Please try again later.'",
        "action": "Retry button, fallback to cached data if available"
      }
    },

    "edge_cases": {
      "no_assets_in_system": {
        "condition": "User has no accessible assets",
        "display": "Empty state: 'No assets available. Contact your administrator.'",
        "action": "Provide support contact link"
      },
      "asset_with_no_movements": {
        "condition": "Selected asset has no movement history",
        "display": "Empty state in curve widget: 'No movements recorded for this asset.'",
        "action": "Suggest expanding time range or checking asset status"
      },
      "corrupted_movement_data": {
        "condition": "Movement data fails validation",
        "display": "Error badge on movement in list: 'Data corrupted'",
        "action": "Skip rendering, log error, notify user"
      },
      "browser_compatibility": {
        "condition": "User on unsupported browser (e.g., IE11)",
        "display": "Banner: 'This application works best on modern browsers. Please upgrade to Chrome, Firefox, or Edge.'",
        "action": "Provide browser download links"
      },
      "viewport_too_small": {
        "condition": "Viewport width < 360px",
        "display": "Warning banner: 'Screen size too small for optimal experience. Some features may be limited.'",
        "behavior": "Graceful degradation to minimal mobile view"
      },
      "too_many_selections": {
        "condition": "User selects 20+ movements in single-asset mode",
        "display": "Warning modal: 'Selecting too many movements may impact performance. Recommended maximum is 8.'",
        "action": "Allow user to proceed or cancel"
      }
    }
  },

  "security_and_permissions": {
    "authentication": {
      "required": true,
      "method": "SSO integration or token-based auth",
      "token_storage": "HttpOnly cookie or secure localStorage",
      "token_refresh": "Silent refresh before expiration"
    },

    "authorization": {
      "asset_access": "User can only view assets they have permission for",
      "movement_data": "User must have read permission for movement data",
      "threshold_editing": "Restricted to users with 'edit_thresholds' permission",
      "data_export": "May be restricted based on data classification",
      "admin_features": "System configuration reserved for admin role"
    },

    "data_protection": {
      "pii_handling": "Ensure no PII in logs or analytics",
      "data_encryption": "Use HTTPS for all API calls",
      "audit_logging": "Log all data access, exports, and threshold edits with user ID and timestamp"
    },

    "rate_limiting": {
      "api_calls": "Implement rate limiting to prevent abuse",
      "export_limit": "Limit number of exports per user per time period"
    }
  },

  "testing_strategy": {
    "unit_tests": {
      "coverage_target": "80%+",
      "focus_areas": [
        "State management logic (Redux slices/Zustand stores)",
        "Data transformation utilities",
        "Greying-out rule engine",
        "Chart data formatting",
        "Validation functions"
      ],
      "tools": "Jest, React Testing Library"
    },

    "component_tests": {
      "test_scenarios": [
        "KPI cards render correct values",
        "Filter bar applies filters correctly",
        "Asset table selection works in single and multi mode",
        "Curve widget renders correct curves based on selection",
        "Macro widget displays trends correctly",
        "Greying-out logic applied correctly"
      ],
      "tools": "React Testing Library, Storybook for visual testing"
    },

    "integration_tests": {
      "test_flows": [
        "Asset selection → movement selection → curve rendering",
        "Mode switch → UI reorganization → selection validation",
        "Filter change → table update → widget update",
        "Export workflow end-to-end"
      ],
      "tools": "Cypress or Playwright"
    },

    "e2e_tests": {
      "critical_paths": [
        "User login → navigate to Assets Analytics → select asset → view curves → export data",
        "Multi-asset comparison workflow",
        "Threshold editing workflow",
        "Navigation from map to analytics page"
      ],
      "tools": "Cypress or Playwright with visual regression testing"
    },

    "performance_tests": {
      "scenarios": [
        "Load page with 1000 assets in table",
        "Render 8 curves simultaneously",
        "Apply multiple filters rapidly",
        "Export large dataset (10,000 data points)"
      ],
      "metrics": [
        "Page load time < 2s",
        "Table render time < 2s",
        "Widget update time < 500ms",
        "Scroll FPS = 60"
      ],
      "tools": "Lighthouse, WebPageTest, custom performance monitoring"
    },

    "accessibility_tests": {
      "automated": "Run axe-core or WAVE on all pages",
      "manual": [
        "Keyboard-only navigation test",
        "Screen reader test (NVDA, JAWS, VoiceOver)",
        "Color contrast verification",
        "Focus management verification"
      ]
    }
  },

  "deployment_and_devops": {
    "build_process": {
      "build_tool": "Vite or Next.js",
      "typescript_compilation": "Strict mode enabled",
      "bundling": "Code splitting by route and component",
      "minification": "Terser for JS, cssnano for CSS",
      "source_maps": "Generated for production debugging"
    },

    "environment_configuration": {
      "environments": ["Development", "Staging", "Production"],
      "environment_variables": [
        "API_BASE_URL",
        "AUTH_ENDPOINT",
        "MAP_API_KEY",
        "FEATURE_FLAGS",
        "LOG_LEVEL"
      ],
      "config_management": ".env files with environment-specific values"
    },

    "ci_cd_pipeline": {
      "version_control": "Git with feature branch workflow",
      "ci_tool": "GitHub Actions, GitLab CI, or Jenkins",
      "pipeline_steps": [
        "Code checkout",
        "Install dependencies",
        "Run linters (ESLint, Prettier)",
        "Run type checking (TypeScript)",
        "Run unit tests",
        "Run integration tests",
        "Build application",
        "Run E2E tests on build",
        "Deploy to environment",
        "Run smoke tests"
      ],
      "deployment_strategy": "Blue-green or rolling deployment",
      "rollback_plan": "Automated rollback on failed health checks"
    },

    "monitoring_and_observability": {
      "error_tracking": "Sentry or similar for JavaScript error tracking",
      "performance_monitoring": "Application performance monitoring (APM) tool",
      "user_analytics": "Track feature usage, user flows, conversion funnels",
      "logging": {
        "client_side": "Log critical errors to backend logging service",
        "server_side": "Structured logging with correlation IDs",
        "log_levels": "DEBUG, INFO, WARN, ERROR"
      },
      "dashboards": "Grafana or similar for real-time monitoring dashboards",
      "alerts": "Configure alerts for error rate spikes, performance degradation, downtime"
    },

    "feature_flags": {
      "tool": "LaunchDarkly, Flagsmith, or custom implementation",
      "use_cases": [
        "Gradual rollout of new features",
        "A/B testing of UI variations",
        "Emergency kill switch for problematic features",
        "User-segment-specific features"
      ]
    }
  },

  "documentation_requirements": {
    "code_documentation": {
      "inline_comments": "Document complex logic, algorithms, workarounds",
      "jsdoc_comments": "All public functions, components, and types",
      "readme_files": "README.md in each major directory explaining purpose and structure"
    },

    "user_documentation": {
      "user_guide": "Comprehensive guide covering all features and workflows",
      "video_tutorials": "Screencasts demonstrating key workflows",
      "tooltips": "Contextual help tooltips throughout interface",
      "faq": "Frequently asked questions and troubleshooting"
    },

    "developer_documentation": {
      "architecture_doc": "High-level system architecture and design decisions",
      "api_documentation": "API endpoints, request/response formats, authentication",
      "component_library": "Storybook or similar for component documentation",
      "setup_guide": "Local development setup instructions",
      "contribution_guide": "Guidelines for contributing code, code style, PR process"
    }
  },

  "future_enhancements": {
    "phase_2_features": [
      {
        "feature": "AI-Powered Insights Panel",
        "description": "Suggest maintenance actions based on detected patterns",
        "examples": [
          "Recommend maintenance for assets with declining health",
          "Predict failures before they occur",
          "Suggest optimal maintenance schedules"
        ]
      },
      {
        "feature": "Custom Dashboards",
        "description": "Allow users to create and save custom dashboard layouts",
        "capabilities": [
          "Drag-and-drop widget arrangement",
          "Save multiple named layouts",
          "Share layouts with team members"
        ]
      },
      {
        "feature": "Collaborative Annotations",
        "description": "Enable team collaboration on diagnostics",
        "capabilities": [
          "Add annotations to specific points on curves",
          "Comment threads on anomalies",
          "Share analysis views via link",
          "@mention team members"
        ]
      },
      {
        "feature": "Mobile App",
        "description": "Dedicated mobile app for field technicians",
        "features": [
          "View critical asset status",
          "Receive push notifications for alarms",
          "Quick data entry for maintenance logs",
          "Offline mode with sync"
        ]
      },
      {
        "feature": "Predictive Analytics",
        "description": "Integrate ML models for predictive maintenance",
        "visualization": [
          "Show predicted health trajectory",
          "Forecast when maintenance will be needed",
          "Confidence intervals on predictions"
        ]
      },
      {
        "feature": "Advanced Filtering",
        "description": "Complex multi-condition filters with save/share",
        "capabilities": [
          "Boolean logic filters (AND/OR/NOT)",
          "Save filter presets",
          "Share filter configurations with team"
        ]
      }
    ]
  },

  "acceptance_criteria": {
    "functional": [
      "✓ Page loads successfully with 1000 assets in table within 2 seconds",
      "✓ Asset table supports search, sort, filter, and multi-select for large datasets",
      "✓ Single-asset mode allows multi-movement selection and comparison",
      "✓ Multi-asset mode enforces one movement per asset and common-unit comparison",
      "✓ Mode switching triggers UI reorganization and greying-out logic correctly",
      "✓ Generic Curve Widget renders all supported metrics (voltage, current, position, RMS, health, reconstruction error) correctly",
      "✓ Data typing system adapts rendering for negative RMS values for Track Circuits",
      "✓ Thresholds display and edit correctly for Signals",
      "✓ Reference curve overlay works correctly",
      "✓ Macro-Statistics Widget displays time-series trends correctly",
      "✓ Health Indicator calculated and displayed correctly in all contexts",
      "✓ Drift detection highlights anomalies and declining trends",
      "✓ Map view synchronizes with table selection bidirectionally",
      "✓ Export functionality generates correct files in CSV, Excel, and JSON formats",
      "✓ Multi-path navigation (from map, alarms, cards) works with context preservation",
      "✓ URL parameters correctly encode and restore page state",
      "✓ User preferences persist across sessions"
    ],

    "non_functional": [
      "✓ Page responsive across mobile (375px), tablet (768px), desktop (1280px), and wide (1920px) viewports",
      "✓ All interactive elements keyboard accessible",
      "✓ WCAG 2.1 AA accessibility compliance verified",
      "✓ Page load performance meets targets (< 2s)",
      "✓ Table virtualization maintains 60fps scrolling with 1000+ rows",
      "✓ Chart rendering smooth with 8 simultaneous curves",
      "✓ Filter application responds within 200ms",
      "✓ No console errors in production build",
      "✓ TypeScript strict mode enabled with no type errors",
      "✓ Unit test coverage > 80%",
      "✓ E2E tests cover all critical user flows",
      "✓ Security audit passed (no critical vulnerabilities)",
      "✓ Cross-browser compatibility verified (Chrome, Firefox, Safari, Edge)"
    ],

    "ux_quality": [
      "✓ Greyed-out states clearly communicate why options unavailable",
      "✓ Loading states provide clear feedback during data fetching",
      "✓ Error messages are clear and actionable",
      "✓ Empty states guide user to next action",
      "✓ Visual hierarchy clear and consistent",
      "✓ Color usage semantic and accessible",
      "✓ Animations smooth and purposeful (not distracting)",
      "✓ Responsive layout maintains usability on all devices",
      "✓ User can complete critical workflows without confusion",
      "✓ Tooltips and help text provide sufficient guidance"
    ]
  },

  "ai_generation_instructions": {
    "target_ai_systems": [
      "Lovable",
      "v0.dev",
      "Bolt.new",
      "Cursor AI",
      "GitHub Copilot Workspace",
      "GPT Engineer"
    ],

    "generation_approach": {
      "step_1": "Generate project scaffold with folder structure, package.json, tsconfig.json",
      "step_2": "Generate TypeScript type definitions for all entities (Asset, Movement, Metric, etc.)",
      "step_3": "Generate constants (asset types, metric types, colors, thresholds)",
      "step_4": "Generate utility functions (data typing, greying logic, chart helpers)",
      "step_5": "Generate state management (Redux slices or Zustand stores)",
      "step_6": "Generate custom hooks (useAssetSelection, useComparisonMode, useMovementData, useGreyingRules)",
      "step_7": "Generate shared UI components (KPICard, StatusBadge, MetricToggle, ExportButton)",
      "step_8": "Generate page-specific components in order: GlobalKPIHeader → FilterContextBar → AssetTable → GenericCurveWidget → MacroStatisticsWidget → MapView",
      "step_9": "Generate main page component that orchestrates all widgets",
      "step_10": "Generate API service layer with mock data or real endpoints",
      "step_11": "Generate tests (unit tests for critical logic, component tests for key components)",
      "step_12": "Generate documentation (README, component docs, user guide outline)"
    },

    "code_quality_requirements": [
      "Use TypeScript with strict mode",
      "Follow functional component pattern with hooks",
      "Implement proper error boundaries",
      "Use memoization (useMemo, useCallback) for performance",
      "Implement loading and error states for all async operations",
      "Use semantic HTML5 elements",
      "Ensure accessibility (ARIA labels, keyboard navigation)",
      "Follow consistent naming conventions (camelCase for variables, PascalCase for components)",
      "Keep components focused and single-purpose",
      "Extract reusable logic into custom hooks",
      "Document complex logic with comments",
      "Use descriptive variable and function names"
    ],

    "styling_requirements": [
      "Use Tailwind CSS for styling",
      "Define custom design tokens for colors, spacing, typography",
      "Implement dark mode support",
      "Ensure responsive design at all breakpoints",
      "Use consistent spacing scale (4px, 8px, 16px, 24px, 32px)",
      "Follow color semantics (green=success, red=danger, amber=warning, blue=info)",
      "Maintain sufficient color contrast for accessibility",
      "Use CSS transitions for smooth state changes",
      "Avoid inline styles; use Tailwind classes or CSS modules"
    ],

    "performance_requirements": [
      "Implement code splitting by route",
      "Lazy load heavy components (charts, map)",
      "Use React.memo for expensive components",
      "Implement virtualization for large lists (TanStack Virtual)",
      "Debounce expensive operations (search, filter)",
      "Optimize bundle size (analyze with webpack-bundle-analyzer)",
      "Use CDN for static assets",
      "Implement service worker for offline capability (optional)",
      "Minimize re-renders with proper dependency arrays"
    ],

    "testing_requirements": [
      "Generate unit tests for all utility functions",
      "Generate component tests for all major components",
      "Ensure tests cover happy path, error cases, and edge cases",
      "Use React Testing Library best practices (query by role, not implementation details)",
      "Mock API calls in tests",
      "Test accessibility with jest-axe",
      "Aim for >80% code coverage"
    ],

    "output_format": [
      "Generate complete, runnable code files",
      "Include proper imports and exports",
      "Add inline comments for complex logic",
      "Generate README with setup instructions",
      "Generate package.json with all dependencies",
      "Generate .env.example with required environment variables",
      "Organize code by feature/component in clean folder structure",
      "Ensure all generated code follows ESLint and Prettier rules"
    ]
  },

  "prompt_examples_for_ai": {
    "example_1_generate_asset_table": {
      "prompt": "Generate a React TypeScript component called AssetTable that:\n- Uses TanStack Table v8 with virtualization\n- Displays 11 columns as specified in component_003_asset_table\n- Implements single-select mode (radio) and multi-select mode (checkbox) based on comparisonMode prop\n- Implements greying-out logic based on greyedOutAssetIds prop\n- Includes column filtering, sorting, and global search\n- Styled with Tailwind CSS\n- Fully accessible with keyboard navigation\n- Includes loading and empty states",
      "expected_output": "Complete AssetTable.tsx file with TypeScript, proper prop types, all features implemented, styled with Tailwind, and accessible"
    },

    "example_2_generate_curve_widget": {
      "prompt": "Generate a React TypeScript component called GenericCurveWidget that:\n- Implements three-panel layout (left 20%, center 60%, right 20%)\n- Left panel has asset selector, movement selector (adapts to single/multi mode), data layer toggles, and reference curve controls\n- Center panel renders multi-line chart using Recharts with voltage, current, position, RMS, health indicator, and reconstruction error support\n- Right panel shows asset info, movement info, health KPIs, alerts, and drift insights\n- Implements mode-aware behaviors as specified in component_004_generic_curve_widget\n- Implements greying-out rules for metrics based on comparison mode and asset type\n- Styled with Tailwind CSS\n- Fully responsive\n- Includes configuration modal for threshold editing and export",
      "expected_output": "Complete GenericCurveWidget.tsx with all sub-components (LeftPanel, CenterPanel, RightPanel, ConfigurationModal), TypeScript types, Recharts integration, full feature implementation"
    },

    "example_3_generate_state_management": {
      "prompt": "Generate Redux Toolkit state management setup for Assets Analytics page including:\n- globalFiltersSlice (assetType, timeRange, status, areaStation, alarmSeverity filters)\n- assetSelectionSlice (selectedAssetIds, comparisonMode)\n- movementSelectionSlice (single mode and multi mode structures)\n- dataLayersSlice (enabledMetrics, thresholdVisible, reconstructionErrorMode, referenceCurveEnabled)\n- macroWidgetSlice (selectedMetric, timeRange, aggregationLevel)\n- userPreferencesSlice (tableColumnVisibility, tableColumnOrder, chartColors, defaultComparisonMode)\n- Include TypeScript types for all state\n- Include selectors for derived state (filteredAssets, availableMetrics, greyedOutAssets, greyedOutMetrics)\n- Set up store configuration with persistence middleware for userPreferences",
      "expected_output": "Complete Redux setup with slices, store.ts, TypeScript types, selectors, and persistence configuration"
    },

    "example_4_generate_greying_logic": {
      "prompt": "Generate a TypeScript utility module called greyingLogic.ts that:\n- Exports function computeGreyedOutAssets(assets, selectedAssetIds, comparisonMode) that returns array of asset IDs that should be greyed out\n- Exports function computeGreyedOutMetrics(enabledMetrics, selectedAssets, comparisonMode, assetTypes) that returns array of metric IDs that should be greyed out\n- Exports function computeGreyedOutMovements(movements, selectedMovementIds, comparisonMode, assetId) that returns array of movement IDs that should be greyed out\n- Implements all greying-out rules specified in the specification\n- Includes comprehensive JSDoc comments\n- Includes unit tests",
      "expected_output": "greyingLogic.ts with all functions, TypeScript types, JSDoc comments, and greyingLogic.test.ts with comprehensive test coverage"
    },

    "example_5_generate_main_page": {
      "prompt": "Generate the main Assets Analytics page component (AssetsAnalyticsPage.tsx) that:\n- Orchestrates all widgets (GlobalKPIHeader, FilterContextBar, AssetTable, GenericCurveWidget, MacroStatisticsWidget, optional MapView)\n- Connects to Redux store for state management\n- Implements URL parameter parsing and state restoration on mount\n- Implements state persistence to URL on state changes\n- Handles loading states for initial data fetch\n- Implements error boundaries\n- Fully responsive layout\n- Styled with Tailwind CSS",
      "expected_output": "Complete AssetsAnalyticsPage.tsx that ties all components together with proper state management, URL sync, and responsive layout"
    }
  }
}
```

---

## HOW TO USE THIS PROMPT

This mega JSON prompt is designed to be fed directly to AI code generation systems like **Lovable**, **v0**, **Bolt**, **Cursor**, or **GPT Engineer**. 

### Recommended Approach:

1. **Feed the entire JSON** to the AI system
2. **Request generation in phases** following the `ai_generation_instructions.generation_approach`
3. **Start with scaffolding** (types, constants, utilities)
4. **Progress to state management** and hooks
5. **Build components incrementally** (shared → page-specific)
6. **Integrate and test** each component as it's generated

### Example Prompts to AI:

**Phase 1:**
```
Using the provided mega JSON specification, generate the complete project scaffold including:
- Folder structure as specified
- package.json with all required dependencies
- tsconfig.json with strict mode
- All TypeScript type definitions from the "types" section
- All constants from the "constants" section
```

**Phase 2:**
```
Using the provided specification, generate all custom hooks:
- useAssetSelection
- useComparisonMode  
- useMovementData
- useGreyingRules
Include full TypeScript types and comprehensive JSDoc comments.
```

**Phase 3:**
```
Generate the AssetTable component following the complete specification in component_003_asset_table.
Ensure it includes:
- TanStack Table v8 with virtualization
- All 11 columns with proper rendering
- Single/multi select modes
- Greying-out logic
- Column filtering, sorting, search
- Tailwind CSS styling
- Full accessibility
- Loading and empty states
```

Continue this incremental approach through all components.

---

This specification contains **EVERY DETAIL** needed to build the complete Assets Analytics page from scratch. It's production-ready, comprehensive, and AI-optimized.
```json
{
  "meta": {
    "document_title": "Assets Analytics Page - Complete Implementation Specification",
    "version": "3.0.0",
    "target_audience": "AI Code Generation Systems (Lovable, v0, Bolt, Cursor, etc.)",
    "purpose": "Generate a fully functional Assets Analytics Page with all widgets, workspace architecture, user interactions, and responsive behaviors",
    "output_type": "Production-ready React/Next.js application",
    "design_system": "Modern enterprise design system with shadcn/ui or similar",
    "state_management": "Redux Toolkit or Zustand recommended",
    "charting_library": "Recharts, Chart.js, or Plotly",
    "table_library": "TanStack Table (React Table v8) with virtualization",
    "styling": "Tailwind CSS with component variants",
    "typescript": "Required - full type safety",
    "accessibility": "WCAG 2.1 AA compliant"
  },

  "project_overview": {
    "page_name": "Assets Analytics Page",
    "legacy_name": "Measurement View",
    "core_purpose": "Fleet-level analytical workspace enabling asset selection via table-first interaction, deep movement-level analysis via generic curve widgets, and long-term trend analysis via macro-statistics widgets",
    "primary_users": [
      "Fleet maintenance engineers",
      "Diagnostic specialists", 
      "Operations managers",
      "Technical analysts"
    ],
    "key_capabilities": [
      "Manage fleets of 300-1000+ assets via high-performance virtualized table",
      "Select assets through table-first interaction model",
      "Analyze movement-level diagnostics with typed data rendering",
      "Compare single asset across multiple movements OR multiple assets at single movement",
      "Track long-term health trends via macro-statistics",
      "Manage thresholds and reference curves",
      "Export analytical data in multiple formats",
      "Navigate from multiple entry points with context preservation"
    ],
    "supported_asset_types": [
      {
        "type": "Point Machine",
        "code": "PM",
        "typical_movement_duration": "~5 seconds",
        "primary_metrics": ["Current", "Voltage", "Position", "RMS"],
        "supports_thresholds": false,
        "supports_negative_rms": false
      },
      {
        "type": "Signal", 
        "code": "SIG",
        "typical_capture_window": "~20 minutes",
        "primary_metrics": ["Current", "Voltage"],
        "supports_thresholds": true,
        "supports_negative_rms": false
      },
      {
        "type": "Track Circuit",
        "code": "TC",
        "typical_capture_window": "Variable",
        "primary_metrics": ["RMS"],
        "supports_thresholds": false,
        "supports_negative_rms": true
      }
    ]
  },

  "technical_architecture": {
    "stack_requirements": {
      "frontend_framework": "React 18+ or Next.js 14+",
      "language": "TypeScript 5+",
      "state_management": "Redux Toolkit or Zustand with persist middleware",
      "styling": "Tailwind CSS 3+ with custom design tokens",
      "component_library": "shadcn/ui or Radix UI primitives",
      "table": "TanStack Table v8 with virtual scrolling",
      "charts": "Recharts or Chart.js with TypeScript types",
      "date_handling": "date-fns or dayjs",
      "form_validation": "Zod or Yup",
      "api_client": "Axios or React Query",
      "build_tool": "Vite or Next.js built-in"
    },

    "folder_structure": {
      "src": {
        "pages": {
          "assets-analytics": "Main page component",
          "_description": "Page-level components and routing"
        },
        "components": {
          "assets-analytics": {
            "GlobalKPIHeader": "Fleet-level KPI cards",
            "FilterContextBar": "Filtering and mode selection",
            "AssetTable": "Virtualized asset table",
            "GenericCurveWidget": "Movement analysis widget",
            "MacroStatisticsWidget": "Trend analysis widget",
            "MapView": "Optional map integration",
            "_description": "Page-specific components"
          },
          "shared": {
            "KPICard": "Reusable KPI card",
            "StatusBadge": "Status indicator",
            "MetricToggle": "Layer toggle component",
            "ExportButton": "Data export",
            "_description": "Shared components"
          }
        },
        "hooks": {
          "useAssetSelection": "Asset selection state management",
          "useComparisonMode": "Comparison mode logic",
          "useMovementData": "Movement data fetching",
          "useGreyingRules": "Greying-out logic",
          "_description": "Custom React hooks"
        },
        "store": {
          "slices": {
            "globalFilters": "Page-level filters",
            "assetSelection": "Selected assets",
            "movementSelection": "Selected movements",
            "dataLayers": "Active metric layers",
            "userPreferences": "User settings"
          },
          "_description": "Redux slices or Zustand stores"
        },
        "types": {
          "asset.types": "Asset type definitions",
          "movement.types": "Movement data types",
          "metric.types": "Metric type definitions",
          "api.types": "API response types",
          "_description": "TypeScript type definitions"
        },
        "utils": {
          "dataTyping": "Metric typing and validation",
          "greyingLogic": "Greying-out rule engine",
          "chartHelpers": "Chart configuration helpers",
          "exportHelpers": "Data export utilities",
          "_description": "Utility functions"
        },
        "services": {
          "assetService": "Asset API calls",
          "movementService": "Movement data API",
          "healthIndicatorService": "Health indicator calculations",
          "_description": "API service layer"
        },
        "constants": {
          "assetTypes": "Asset type configurations",
          "metricTypes": "Metric type definitions",
          "colorPalette": "Chart colors",
          "thresholds": "Default thresholds",
          "_description": "Application constants"
        }
      }
    },

    "state_management_architecture": {
      "global_state": {
        "filters": {
          "assetType": "string[]",
          "timeRange": "{ start: Date, end: Date }",
          "status": "('OK' | 'Warning' | 'Critical')[]",
          "areaStation": "string[]",
          "alarmSeverity": "string[]"
        },
        "assetSelection": {
          "selectedAssetIds": "string[]",
          "comparisonMode": "'single' | 'multi'"
        },
        "movementSelection": {
          "singleMode": "{ assetId: string, movementIds: string[] }",
          "multiMode": "{ assetId: string, movementId: string }[]"
        },
        "dataLayers": {
          "enabledMetrics": "string[]",
          "thresholdVisible": "boolean",
          "reconstructionErrorMode": "'curve' | 'points'",
          "referenceCurveEnabled": "boolean"
        },
        "macroWidget": {
          "selectedMetric": "string",
          "timeRange": "{ start: Date, end: Date }",
          "aggregationLevel": "'raw' | 'daily' | 'weekly' | 'monthly'"
        },
        "userPreferences": {
          "tableColumnVisibility": "Record<string, boolean>",
          "tableColumnOrder": "string[]",
          "chartColors": "Record<string, string>",
          "defaultComparisonMode": "'single' | 'multi'"
        }
      },

      "derived_state": {
        "filteredAssets": "Computed from global filters + asset list",
        "availableMetrics": "Computed from selected asset types",
        "greyedOutAssets": "Computed from comparison mode + selection",
        "greyedOutMetrics": "Computed from comparison mode + metric selection",
        "kpiValues": "Computed from filtered assets"
      },

      "async_state": {
        "assetList": "{ data, loading, error }",
        "movementData": "{ data, loading, error }",
        "macroStatistics": "{ data, loading, error }",
        "healthIndicators": "{ data, loading, error }"
      }
    },

    "data_flow": {
      "flow_001_page_load": [
        "1. User navigates to page (potentially with URL params)",
        "2. Parse URL params to determine initial state",
        "3. Fetch asset list based on user permissions",
        "4. Apply initial filters from URL or defaults",
        "5. Render KPI header, filter bar, and asset table",
        "6. Widgets show empty state prompting asset selection"
      ],

      "flow_002_asset_selection": [
        "1. User selects asset(s) from table",
        "2. Update assetSelection state",
        "3. Apply greying-out rules based on comparison mode",
        "4. Fetch movement list for selected asset(s)",
        "5. Update movement selector UI",
        "6. Widgets remain in empty state until movements selected"
      ],

      "flow_003_movement_selection": [
        "1. User selects movement(s) from movement selector",
        "2. Update movementSelection state",
        "3. Fetch detailed movement data",
        "4. Render curves in Generic Curve Widget",
        "5. Update right panel with contextual insights"
      ],

      "flow_004_mode_switch": [
        "1. User toggles comparison mode",
        "2. Update comparisonMode state",
        "3. Apply greying-out rules for new mode",
        "4. Reorganize movement selector UI",
        "5. Clear invalid selections (e.g., multiple movements in multi-asset mode)",
        "6. Show toast notification explaining mode change",
        "7. Re-render widgets with new constraints"
      ],

      "flow_005_layer_toggle": [
        "1. User toggles metric layer",
        "2. Update dataLayers state",
        "3. Re-render chart with new layer configuration",
        "4. Maintain zoom/pan state if possible"
      ],

      "flow_006_export": [
        "1. User clicks export button",
        "2. Show export configuration modal",
        "3. User selects format and scope",
        "4. Generate export file (client-side or server-side)",
        "5. Trigger download",
        "6. Log export event for audit"
      ]
    },

    "responsive_breakpoints": {
      "mobile": "< 768px",
      "tablet": "768px - 1279px", 
      "desktop": "1280px - 1919px",
      "wide": ">= 1920px"
    }
  },

  "component_specifications": {
    "component_001_global_kpi_header": {
      "component_name": "GlobalKPIHeader",
      "file_path": "src/components/assets-analytics/GlobalKPIHeader.tsx",
      
      "purpose": "Display fleet-level health indicators that update based on current filter scope",
      
      "props_interface": {
        "filteredAssets": "Asset[]",
        "loading": "boolean",
        "onKPIClick": "(kpiType: KPIType) => void"
      },

      "kpi_cards": [
        {
          "id": "total_assets",
          "label": "Total Assets",
          "calculation": "filteredAssets.length",
          "icon": "Database",
          "color": "neutral",
          "clickable": false
        },
        {
          "id": "operational",
          "label": "Operational",
          "calculation": "filteredAssets.filter(a => a.status === 'OK').length",
          "icon": "CheckCircle",
          "color": "success",
          "clickable": true,
          "click_action": "Filter to show only operational assets"
        },
        {
          "id": "warning",
          "label": "Warning", 
          "calculation": "filteredAssets.filter(a => a.status === 'Warning').length",
          "icon": "AlertTriangle",
          "color": "warning",
          "clickable": true,
          "click_action": "Filter to show only warning assets"
        },
        {
          "id": "critical",
          "label": "Critical",
          "calculation": "filteredAssets.filter(a => a.status === 'Critical').length",
          "icon": "XCircle",
          "color": "danger",
          "clickable": true,
          "click_action": "Filter to show only critical assets"
        },
        {
          "id": "active_alarms",
          "label": "Active Alarms",
          "calculation": "filteredAssets.reduce((sum, a) => sum + a.activeAlarms, 0)",
          "icon": "Bell",
          "color": "danger",
          "clickable": true,
          "click_action": "Navigate to Alarm View with current filter context"
        },
        {
          "id": "fleet_health",
          "label": "Fleet Health",
          "calculation": "Average of most recent health indicators",
          "icon": "Activity",
          "color": "info",
          "display_format": "Percentage with trend arrow",
          "trend_calculation": "Compare to previous period average",
          "clickable": false
        }
      ],

      "layout": {
        "desktop": "Grid with 6 columns (one card per column)",
        "tablet": "Grid with 3 columns (2 rows)",
        "mobile": "Grid with 2 columns (3 rows)"
      },

      "styling": {
        "container": "bg-white dark:bg-gray-800 shadow-sm rounded-lg p-4 mb-6",
        "grid": "grid grid-cols-6 tablet:grid-cols-3 mobile:grid-cols-2 gap-4",
        "card": "flex flex-col items-center justify-center p-4 rounded-md border border-gray-200 hover:border-gray-300 transition-all",
        "card_clickable": "cursor-pointer hover:shadow-md",
        "icon": "w-8 h-8 mb-2",
        "label": "text-sm text-gray-600 dark:text-gray-400",
        "value": "text-3xl font-bold",
        "trend": "text-sm flex items-center gap-1 mt-1"
      },

      "behavior": {
        "update_trigger": "filteredAssets prop change",
        "loading_state": "Skeleton loaders for each card",
        "click_handling": "Call onKPIClick with kpiType if clickable",
        "animation": "Fade-in on mount, number count-up animation on update"
      },

      "accessibility": {
        "card_role": "button for clickable cards, article for non-clickable",
        "aria_label": "Descriptive label for each card",
        "keyboard_navigation": "Tab through clickable cards, Enter to activate"
      },

      "code_structure": {
        "imports": [
          "React, useMemo from 'react'",
          "Icons from 'lucide-react'",
          "Card components from '@/components/ui/card'",
          "Skeleton from '@/components/ui/skeleton'"
        ],
        "main_component": "Functional component with TypeScript",
        "sub_components": [
          "KPICard - renders individual KPI card",
          "TrendIndicator - renders trend arrow and percentage"
        ],
        "hooks_used": [
          "useMemo for KPI calculations to prevent unnecessary re-renders"
        ]
      }
    },

    "component_002_filter_context_bar": {
      "component_name": "FilterContextBar",
      "file_path": "src/components/assets-analytics/FilterContextBar.tsx",

      "purpose": "Define and communicate current analysis scope, manage filters and comparison mode",

      "props_interface": {
        "filters": "GlobalFilters",
        "comparisonMode": "'single' | 'multi'",
        "onFiltersChange": "(filters: GlobalFilters) => void",
        "onComparisonModeChange": "(mode: 'single' | 'multi') => void",
        "assetTypeOptions": "AssetType[]",
        "areaStationOptions": "AreaStation[]"
      },

      "filter_components": [
        {
          "id": "asset_type_filter",
          "type": "multi-select",
          "label": "Asset Type",
          "component": "MultiSelectDropdown",
          "options": "assetTypeOptions",
          "display_format": "Checkboxes with asset type icons",
          "default": "All selected",
          "behavior": "Update filters.assetType on change"
        },
        {
          "id": "time_range_filter",
          "type": "date-range-picker",
          "label": "Time Range",
          "component": "DateRangePicker",
          "presets": ["Last 24h", "Last 7d", "Last 30d", "Last 90d", "Custom"],
          "default": "Last 7d",
          "behavior": "Update filters.timeRange on change"
        },
        {
          "id": "status_filter",
          "type": "multi-select",
          "label": "Status",
          "component": "CheckboxGroup",
          "options": ["OK", "Warning", "Critical"],
          "default": "All selected",
          "behavior": "Update filters.status on change"
        },
        {
          "id": "area_station_filter",
          "type": "hierarchical-select",
          "label": "Area / Station",
          "component": "HierarchicalSelect",
          "options": "areaStationOptions",
          "searchable": true,
          "default": "All",
          "behavior": "Update filters.areaStation on change"
        },
        {
          "id": "alarm_severity_filter",
          "type": "multi-select",
          "label": "Alarm Severity",
          "component": "MultiSelectDropdown",
          "options": ["Critical", "Minor", "No alarms"],
          "default": "All",
          "behavior": "Update filters.alarmSeverity on change"
        }
      ],

      "comparison_mode_toggle": {
        "component": "SegmentedControl",
        "position": "Right side of filter bar",
        "options": [
          {
            "value": "single",
            "label": "Single Asset",
            "icon": "User",
            "tooltip": "Compare multiple movements for one asset"
          },
          {
            "value": "multi",
            "label": "Multi-Asset",
            "icon": "Users",
            "tooltip": "Compare same movement across multiple assets"
          }
        ],
        "default": "single",
        "behavior": "Call onComparisonModeChange on toggle, show confirmation if selection will be cleared"
      },

      "active_filters_display": {
        "component": "FilterChips",
        "position": "Below filter controls",
        "display_logic": "Show chip for each active filter (excluding 'All' selections)",
        "chip_format": "FilterLabel: Value(s)",
        "remove_action": "Click X to remove individual filter",
        "clear_all_button": "Clear All Filters button shown when any filter active"
      },

      "layout": {
        "desktop": "Horizontal flex layout with filters on left, mode toggle on right",
        "tablet": "Wrap filters to 2 rows if needed",
        "mobile": "Stack filters vertically, mode toggle at top"
      },

      "styling": {
        "container": "bg-white dark:bg-gray-800 shadow-sm rounded-lg p-4 mb-4 sticky top-0 z-10",
        "filters_row": "flex flex-wrap gap-4 items-center",
        "filter_component": "min-w-[200px]",
        "mode_toggle": "ml-auto",
        "chips_row": "flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-200"
      },

      "behavior": {
        "filter_change": "Debounce filter updates by 300ms to prevent excessive re-renders",
        "mode_change": "Show confirmation dialog if switching mode will clear current selection",
        "url_sync": "Sync filter state with URL query parameters",
        "persistence": "Save filter preferences to localStorage"
      },

      "accessibility": {
        "filter_labels": "Proper label association with controls",
        "keyboard_navigation": "Tab through filters, Arrow keys within dropdowns",
        "screen_reader": "Announce filter changes and active filter count"
      },

      "code_structure": {
        "imports": [
          "React, useState, useEffect, useCallback from 'react'",
          "Filter components from '@/components/ui'",
          "Icons from 'lucide-react'",
          "useDebounce from '@/hooks/useDebounce'",
          "useQueryParams from '@/hooks/useQueryParams'"
        ],
        "state_management": "Local state for filter UI, emit changes via onFiltersChange",
        "sub_components": [
          "FilterChip - individual filter chip",
          "ClearFiltersButton - clear all button"
        ]
      }
    },

    "component_003_asset_table": {
      "component_name": "AssetTable",
      "file_path": "src/components/assets-analytics/AssetTable.tsx",

      "purpose": "Primary asset selection interface with virtualized table for 1000+ assets",

      "props_interface": {
        "assets": "Asset[]",
        "selectedAssetIds": "string[]",
        "comparisonMode": "'single' | 'multi'",
        "greyedOutAssetIds": "string[]",
        "onSelectionChange": "(assetIds: string[]) => void",
        "onAssetClick": "(assetId: string) => void",
        "loading": "boolean"
      },

      "column_definitions": [
        {
          "id": "selection",
          "header": "Checkbox for select all",
          "cell": "Checkbox (radio in single mode, checkbox in multi mode)",
          "width": 40,
          "sticky": "left",
          "sortable": false,
          "behavior": "Single-select in single mode, multi-select in multi mode"
        },
        {
          "id": "assetName",
          "header": "Asset Name / ID",
          "accessor": "name",
          "width": 180,
          "sticky": "left after selection",
          "sortable": true,
          "filterable": true,
          "cell_render": "Bold text, clickable, shows icon for asset type",
          "click_action": "Select asset and scroll to it if needed"
        },
        {
          "id": "type",
          "header": "Type",
          "accessor": "type",
          "width": 120,
          "sortable": true,
          "filterable": true,
          "cell_render": "Icon + text label with type-specific color",
          "filter_type": "Multi-select dropdown"
        },
        {
          "id": "areaStation",
          "header": "Area / Station",
          "accessor": "location",
          "width": 150,
          "sortable": true,
          "filterable": true,
          "cell_render": "Hierarchical display (Area > Station)",
          "filter_type": "Hierarchical search"
        },
        {
          "id": "status",
          "header": "Status",
          "accessor": "status",
          "width": 100,
          "sortable": true,
          "filterable": true,
          "cell_render": "Status badge (OK=green, Warning=amber, Critical=red)",
          "filter_type": "Multi-select checkboxes"
        },
        {
          "id": "healthIndicator",
          "header": "Health Indicator",
          "accessor": "healthIndicator",
          "width": 120,
          "sortable": true,
          "filterable": true,
          "cell_render": "Percentage bar with color gradient based on value",
          "filter_type": "Range slider",
          "tooltip": "Shows calculation timestamp on hover"
        },
        {
          "id": "alarmStatus",
          "header": "Alarm Status",
          "accessor": "activeAlarms",
          "width": 120,
          "sortable": true,
          "filterable": true,
          "cell_render": "Severity badge with count (e.g., '3 Critical')",
          "click_action": "Navigate to Alarm Detail View for this asset",
          "filter_type": "Multi-select dropdown"
        },
        {
          "id": "lastActivity",
          "header": "Last Activity",
          "accessor": "lastActivityTimestamp",
          "width": 140,
          "sortable": true,
          "filterable": true,
          "cell_render": "Relative time (e.g., '2h ago')",
          "tooltip": "Shows absolute timestamp on hover",
          "filter_type": "Date range"
        },
        {
          "id": "rNumber",
          "header": "R Number",
          "accessor": "rNumber",
          "width": 120,
          "sortable": true,
          "filterable": true,
          "searchable": true,
          "cell_render": "Monospace text",
          "filter_type": "Text search"
        },
        {
          "id": "ipAddress",
          "header": "IP Address",
          "accessor": "ipAddress",
          "width": 140,
          "sortable": true,
          "filterable": true,
          "searchable": true,
          "cell_render": "Monospace text with copy button",
          "filter_type": "Text search"
        },
        {
          "id": "actions",
          "header": "Actions",
          "width": 80,
          "sticky": "right",
          "sortable": false,
          "cell_render": "Three-dot menu button",
          "menu_items": [
            "View details",
            "View on map",
            "View alarms",
            "Export data",
            "Set as reference"
          ]
        }
      ],

      "table_features": {
        "virtualization": {
          "enabled": true,
          "library": "TanStack Table Virtual",
          "estimated_row_height": 48,
          "overscan": 10,
          "purpose": "Handle 1000+ assets smoothly"
        },

        "sorting": {
          "enabled": true,
          "multi_column": true,
          "default_sort": { "column": "assetName", "direction": "asc" },
          "sort_indicator": "Arrow icon in column header",
          "behavior": "Click header to sort, shift+click for multi-column"
        },

        "filtering": {
          "column_filters": true,
          "global_search": {
            "enabled": true,
            "position": "Top-right of table",
            "search_columns": ["assetName", "rNumber", "ipAddress", "areaStation"],
            "debounce": 300,
            "placeholder": "Search assets..."
          },
          "filter_ui": "Column header filter icon, click to open filter popover"
        },

        "selection": {
          "single_mode_behavior": {
            "selection_type": "Radio button behavior",
            "on_select": "Deselect previous, select new, grey out all others",
            "visual_feedback": "Selected row highlighted with primary color background"
          },
          "multi_mode_behavior": {
            "selection_type": "Checkbox behavior",
            "select_all": "Header checkbox selects all visible (filtered) assets",
            "bulk_limit_warning": "Show warning if more than 10 assets selected",
            "visual_feedback": "Selected rows highlighted"
          }
        },

        "greying_out": {
          "trigger": "greyedOutAssetIds prop",
          "visual_treatment": "50% opacity, not-allowed cursor, disabled checkbox",
          "tooltip": "Explains why asset is greyed out",
          "examples": [
            "Single mode: 'Switch to Multi-Asset mode to select multiple assets'",
            "No movement data: 'No movement data available for selected time range'"
          ]
        },

        "column_customization": {
          "show_hide_columns": "Gear menu to toggle column visibility",
          "reorder_columns": "Drag column headers to reorder",
          "resize_columns": "Drag column divider to resize",
          "save_preferences": "Auto-save to localStorage"
        },

        "pagination": {
          "type": "Infinite scroll (virtualized) or traditional pagination",
          "page_size_options": [50, 100, 200, 500],
          "default_page_size": 100,
          "total_count_display": "Showing X-Y of Z assets"
        },

        "export": {
          "button_position": "Top-right toolbar",
          "formats": ["CSV", "Excel"],
          "scope_options": ["Selected assets", "Filtered assets", "All assets"]
        }
      },

      "layout": {
        "desktop": "Full table with all columns visible, horizontal scroll if needed",
        "tablet": "Horizontal scroll enabled, sticky first column",
        "mobile": "Transform to card-based list view showing key columns only"
      },

      "styling": {
        "container": "bg-white dark:bg-gray-800 shadow-sm rounded-lg overflow-hidden mb-6",
        "toolbar": "flex justify-between items-center p-4 border-b border-gray-200",
        "table": "w-full border-collapse",
        "header_row": "bg-gray-50 dark:bg-gray-700 border-b border-gray-200",
        "header_cell": "px-4 py-3 text-left text-sm font-medium text-gray-700 dark:text-gray-300",
        "body_row": "border-b border-gray-100 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors",
        "body_row_selected": "bg-blue-50 dark:bg-blue-900/20",
        "body_row_greyed": "opacity-50 cursor-not-allowed",
        "body_cell": "px-4 py-3 text-sm text-gray-900 dark:text-gray-100",
        "sticky_column": "sticky bg-white dark:bg-gray-800 z-10"
      },

      "behavior": {
        "selection_change": "Call onSelectionChange with new array of selected asset IDs",
        "row_click": "Select asset (respecting single/multi mode)",
        "checkbox_click": "Toggle selection without triggering row click",
        "action_menu_click": "Open action menu, trigger respective action",
        "performance": "Virtualization ensures 60fps scrolling with 1000+ rows"
      },

      "accessibility": {
        "table_role": "grid role with row and gridcell roles",
        "column_headers": "th elements with proper scope",
        "keyboard_navigation": "Arrow keys to navigate cells, Space to select, Enter to activate",
        "screen_reader": "Announce row selection and total count",
        "focus_management": "Visible focus indicators, focus trap in action menus"
      },

      "empty_states": {
        "no_assets": {
          "condition": "assets.length === 0 && !loading",
          "display": "Empty state illustration with message 'No assets found'",
          "action": "Clear filters button if filters active"
        },
        "loading": {
          "condition": "loading === true",
          "display": "Skeleton rows (10 rows) with loading animation"
        },
        "no_filtered_results": {
          "condition": "filteredAssets.length === 0 && assets.length > 0",
          "display": "Message 'No assets match your filters'",
          "action": "Clear filters button"
        }
      },

      "code_structure": {
        "imports": [
          "React, useMemo, useCallback from 'react'",
          "useReactTable, getCoreRowModel, getSortedRowModel, getFilteredRowModel from '@tanstack/react-table'",
          "useVirtualizer from '@tanstack/react-virtual'",
          "Table components from '@/components/ui/table'",
          "Icons from 'lucide-react'",
          "Badge from '@/components/ui/badge'"
        ],
        "table_setup": "Configure TanStack Table with column definitions, data, state",
        "virtualization_setup": "Configure virtualizer with table row count and estimated size",
        "sub_components": [
          "TableToolbar - search, export, column customization",
          "TableHeader - sortable column headers with filter icons",
          "TableRow - virtualized row component",
          "ActionMenu - dropdown menu for row actions"
        ],
        "performance_optimizations": [
          "useMemo for column definitions and filtered data",
          "useCallback for event handlers",
          "React.memo for row components",
          "Virtualization for large datasets"
        ]
      }
    },

    "component_004_generic_curve_widget": {
      "component_name": "GenericCurveWidget",
      "file_path": "src/components/assets-analytics/GenericCurveWidget.tsx",

      "purpose": "Unified movement-level analytical engine with typed data rendering, layer management, and mode-aware constraints",

      "props_interface": {
        "selectedAssets": "Asset[]",
        "selectedMovements": "Movement[]",
        "comparisonMode": "'single' | 'multi'",
        "enabledMetrics": "string[]",
        "onMetricsChange": "(metrics: string[]) => void",
        "thresholdVisible": "boolean",
        "onThresholdVisibleChange": "(visible: boolean) => void",
        "referenceCurve": "ReferenceCurve | null",
        "onReferenceCurveChange": "(curve: ReferenceCurve | null) => void"
      },

      "widget_layout": {
        "structure": "Three-panel layout: Left (20%), Center (60%), Right (20%)",
        
        "left_panel": {
          "sections": [
            {
              "id": "asset_selector",
              "label": "Selected Assets",
              "content": "List of selected assets from table",
              "single_mode": "Shows single asset name",
              "multi_mode": "Shows list of assets with movement dropdown per asset",
              "interaction": "Click to deselect (returns to table)"
            },
            {
              "id": "movement_selector",
              "label": "Movements",
              "single_mode": {
                "display": "Multi-select list of movements",
                "format": "Checkbox list with date/time and duration",
                "sort": "Reverse chronological",
                "limit_warning": "Show warning if more than 8 movements selected"
              },
              "multi_mode": {
                "display": "Dropdown per asset in asset list",
                "format": "Single-select dropdown",
                "enforcement": "Strictly one movement per asset",
                "validation": "Disable additional selections if limit reached"
              }
            },
            {
              "id": "data_layers",
              "label": "Data Layers",
              "content": "Toggleable metric layers",
              "layers": [
                {
                  "id": "voltage",
                  "label": "Voltage",
                  "color": "#EF4444",
                  "available_for": ["PM", "SIG"],
                  "unavailable_tooltip": "Voltage not available for Track Circuits"
                },
                {
                  "id": "current",
                  "label": "Current",
                  "color": "#3B82F6",
                  "available_for": ["PM", "SIG"],
                  "unavailable_tooltip": "Current not available for Track Circuits"
                },
                {
                  "id": "position",
                  "label": "Position",
                  "color": "#10B981",
                  "available_for": ["PM"],
                  "unavailable_tooltip": "Position only available for Point Machines"
                },
                {
                  "id": "rms",
                  "label": "RMS",
                  "color": "#8B5CF6",
                  "available_for": ["PM", "TC"],
                  "unavailable_tooltip": "RMS not available for Signals"
                },
                {
                  "id": "health_indicator",
                  "label": "Health Indicator",
                  "color": "#F59E0B",
                  "available_for": ["PM", "SIG", "TC"],
                  "unavailable_tooltip": null
                },
                {
                  "id": "thresholds",
                  "label": "Thresholds",
                  "color": "#EF4444",
                  "available_for": ["SIG"],
                  "unavailable_tooltip": "Thresholds only available for Signals",
                  "sub_options": ["Upper Threshold", "Lower Threshold"]
                },
                {
                  "id": "reconstruction_error",
                  "label": "Reconstruction Error",
                  "color": "#F97316",
                  "available_for": ["PM", "SIG", "TC"],
                  "display_mode_selector": {
                    "options": ["Curve", "Points"],
                    "default": "Points"
                  }
                }
              ],
              "common_unit_enforcement": {
                "trigger": "Multi-asset mode AND multiple assets selected",
                "behavior": "If voltage selected for one asset, grey out all non-voltage metrics",
                "visual": "Greyed out metrics with tooltip explaining common unit requirement"
              }
            },
            {
              "id": "reference_curve",
              "label": "Reference Curve",
              "toggle": "Checkbox to enable",
              "source_selector": {
                "type": "Dropdown",
                "options": [
                  "Select from movement history",
                  "Use reference asset movement",
                  "Upload custom reference"
                ]
              },
              "display": "Dashed line overlay on graph"
            }
          ]
        },

        "center_panel": {
          "component": "MultiLineCurveGraph",
          "chart_library": "Recharts or Chart.js",
          
          "axes": {
            "x_axis": {
              "label": "Time (seconds)",
              "type": "linear",
              "domain": "Auto-adjusted based on movement duration",
              "grid": true
            },
            "y_axis_primary": {
              "label": "Dynamic based on active metric(s)",
              "type": "linear",
              "domain": "Auto-adjusted, supports negative values if RMS for TC",
              "grid": true
            },
            "y_axis_secondary": {
              "enabled": "Optional for dual-axis if needed",
              "position": "right"
            }
          },

          "curve_rendering": {
            "line_style": "Solid for data, dashed for reference",
            "line_width": 2,
            "point_markers": "Enabled for reconstruction error points mode",
            "colors": "From metric type definitions, user-customizable",
            "opacity": 1,
            "legend": {
              "position": "bottom",
              "interactive": true,
              "click_behavior": "Toggle curve visibility"
            }
          },

          "threshold_rendering": {
            "condition": "thresholdVisible && asset type is Signal",
            "display": "Horizontal dashed lines",
            "color": "Red (#EF4444) with 70% opacity",
            "labels": "Threshold value on y-axis",
            "editable": {
              "enabled": "If user has edit permission",
              "interaction": "Double-click threshold line to edit value",
              "validation": "Upper > Lower, within valid range",
              "save": "Update threshold in backend, refresh graph"
            }
          },

          "interactions": {
            "zoom": {
              "enabled": true,
              "method": "Mouse wheel or pinch gesture",
              "constraint": "X-axis only or both axes",
              "reset": "Reset zoom button in toolbar"
            },
            "pan": {
              "enabled": true,
              "method": "Click and drag",
              "constraint": "Works only when zoomed in"
            },
            "tooltip": {
              "enabled": true,
              "trigger": "Hover over curve",
              "content": [
                "Time value",
                "Metric value(s)",
                "Asset name if multi-asset",
                "Movement timestamp"
              ],
              "style": "Dark background, white text, rounded corners"
            },
            "crosshair": {
              "enabled": true,
              "style": "Vertical line following mouse"
            }
          },

          "visual_clarity_rules": {
            "max_curves": 8,
            "warning_threshold": 6,
            "warning_message": "Too many curves may reduce readability. Consider reducing selection.",
            "color_distinctness": "Ensure sufficient contrast between curve colors",
            "legend_grouping": "Group by asset in multi-asset mode, by movement in single mode"
          },

          "empty_state": {
            "condition": "No movements selected",
            "display": "Message: 'Select movements from the left panel to view curves'",
            "illustration": "Empty graph placeholder"
          },

          "loading_state": {
            "condition": "Movement data loading",
            "display": "Skeleton graph with loading spinner",
            "message": "Loading movement data..."
          },

          "error_state": {
            "condition": "Error loading movement data",
            "display": "Error icon with message",
            "action": "Retry button"
          }
        },

        "right_panel": {
          "sections": [
            {
              "id": "asset_info",
              "label": "Asset Information",
              "content": [
                "Asset name/ID",
                "Asset type with icon",
                "Location (Area > Station)",
                "Current status badge",
                "Last activity timestamp"
              ],
              "update_trigger": "Asset selection change"
            },
            {
              "id": "movement_info",
              "label": "Movement Information",
              "content": [
                "Movement timestamp",
                "Duration",
                "Status (success/failure)",
                "Operator or trigger"
              ],
              "multi_movement_display": "Summary stats if multiple movements",
              "update_trigger": "Movement selection change"
            },
            {
              "id": "active_alerts",
              "label": "Active Alerts",
              "content": "List of active alarms for selected asset(s)",
              "item_format": "Severity badge + alert message",
              "click_action": "Navigate to Alarm Detail View",
              "empty_state": "No active alerts"
            },
            {
              "id": "health_kpis",
              "label": "Health KPIs",
              "metrics": [
                {
                  "label": "Health Indicator",
                  "value": "Most recent health score",
                  "display": "Percentage with trend arrow",
                  "trend": "Compare to previous movement or period average"
                },
                {
                  "label": "MTBF",
                  "value": "Mean time between failures",
                  "display": "Days or hours"
                },
                {
                  "label": "Movement Count",
                  "value": "Count in selected time range",
                  "display": "Number"
                }
              ]
            },
            {
              "id": "drift_detection",
              "label": "Drift Insights",
              "content": "AI/rule-based drift detection results",
              "item_format": "Icon + severity + message",
              "example": "Warning: Increasing current trend detected over last 30 days",
              "click_action": "Expand to show detailed drift analysis"
            },
            {
              "id": "configuration",
              "label": null,
              "content": "Gear icon button",
              "click_action": "Open widget configuration modal",
              
              "configuration_modal": {
                "title": "Curve Widget Settings",
                "tabs": [
                  {
                    "label": "Display",
                    "controls": [
                      { "type": "slider", "label": "Line width", "range": [1, 5], "default": 2 },
                      { "type": "toggle", "label": "Show grid lines", "default": true },
                      { "type": "toggle", "label": "Show legend", "default": true },
                      { "type": "toggle", "label": "Show tooltips", "default": true }
                    ]
                  },
                  {
                    "label": "Metrics",
                    "controls": [
                      { "type": "color-picker", "label": "Voltage color", "default": "#EF4444" },
                      { "type": "color-picker", "label": "Current color", "default": "#3B82F6" },
                      { "type": "select", "label": "Y-axis range", "options": ["Auto", "Manual"], "default": "Auto" }
                    ]
                  },
                  {
                    "label": "Thresholds",
                    "available_for": "Signals only",
                    "controls": [
                      { "type": "number", "label": "Upper threshold", "unit": "V or A" },
                      { "type": "number", "label": "Lower threshold", "unit": "V or A" },
                      { "type": "color-picker", "label": "Threshold color", "default": "#EF4444" },
                      { "type": "toggle", "label": "Show thresholds", "default": true }
                    ]
                  },
                  {
                    "label": "Export",
                    "controls": [
                      { "type": "select", "label": "Export format", "options": ["CSV", "Excel", "JSON"], "default": "CSV" },
                      { "type": "select", "label": "Export scope", "options": ["Visible data", "All selected"], "default": "Visible data" },
                      { "type": "toggle", "label": "Include metadata", "default": true },
                      { "type": "button", "label": "Download", "action": "Trigger export" }
                    ]
                  }
                ],
                "actions": {
                  "save": "Save configuration to user preferences",
                  "reset": "Reset to default settings",
                  "cancel": "Close without saving"
                }
              }
            }
          ]
        }
      },

      "mode_specific_behaviors": {
        "single_asset_mode": {
          "asset_selection": "Show single selected asset name in left panel",
          "movement_selection": "Multi-select list of movements",
          "data_layers": "Mixed units allowed (e.g., voltage + current simultaneously)",
          "graph_legend": "Grouped by movement (e.g., 'Movement 1 - Voltage', 'Movement 1 - Current')",
          "use_case": "Compare how same asset behaved across different movements"
        },

        "multi_asset_mode": {
          "asset_selection": "List of selected assets with movement dropdown per asset",
          "movement_selection": "Single-select dropdown per asset, strictly one movement each",
          "data_layers": "Common unit enforced - if voltage selected, only voltage available for all assets",
          "graph_legend": "Grouped by asset (e.g., 'Asset A - Voltage', 'Asset B - Voltage')",
          "use_case": "Compare how different assets behaved in same context"
        }
      },

      "greying_out_implementation": {
        "rules": [
          {
            "condition": "Single asset mode active",
            "target": "All assets except selected in left panel asset list",
            "visual": "50% opacity, disabled",
            "tooltip": "Switch to Multi-Asset mode to select multiple assets"
          },
          {
            "condition": "Multi-asset mode + voltage selected for one asset",
            "target": "All non-voltage metric toggles",
            "visual": "50% opacity, disabled checkboxes",
            "tooltip": "Only common units can be compared in multi-asset mode"
          },
          {
            "condition": "Multi-asset mode + one movement selected for asset",
            "target": "Other movements in that asset's dropdown",
            "visual": "Disabled dropdown options",
            "tooltip": "Only one movement per asset allowed in multi-asset mode"
          },
          {
            "condition": "Metric not available for selected asset type",
            "target": "Metric toggle (e.g., Position for Signals)",
            "visual": "50% opacity, disabled checkbox",
            "tooltip": "Position not available for Signals"
          },
          {
            "condition": "User lacks threshold edit permission",
            "target": "Threshold value input fields",
            "visual": "Read-only, greyed out",
            "tooltip": "You do not have permission to edit thresholds"
          }
        ]
      },

      "data_typing_system": {
        "purpose": "Automatic rendering adaptation based on metric type metadata",
        "implementation": {
          "metric_definitions": "Centralized constant defining each metric type with unit, axis label, color, supports_negative flag",
          "incoming_data_structure": "Each data point tagged with metricType: 'voltage' | 'current' | 'position' | 'rms' | 'health_indicator' | 'reconstruction_error'",
          "rendering_logic": "Switch on metricType to determine axis configuration, color, display format",
          "example": "If metricType === 'rms' && assetType === 'TC', enable negative y-axis values"
        }
      },

      "performance_optimization": {
        "data_downsampling": "For movements with >10,000 data points, downsample to ~1,000 points for display",
        "lazy_rendering": "Only render visible portion of graph, lazy load on zoom/pan",
        "debounced_updates": "Debounce layer toggle changes by 100ms",
        "memoization": "Memoize expensive calculations like data transformations",
        "web_workers": "Use web workers for data processing if available"
      },

      "accessibility": {
        "keyboard_navigation": "Tab through left panel controls, arrow keys within lists",
        "screen_reader": "Announce layer changes, asset/movement selection changes",
        "focus_management": "Visible focus indicators, focus trap in modals",
        "aria_labels": "All interactive elements have descriptive labels"
      },

      "code_structure": {
        "imports": [
          "React, useState, useEffect, useMemo, useCallback from 'react'",
          "Recharts components (LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer)",
          "UI components from '@/components/ui'",
          "Icons from 'lucide-react'",
          "useMovementData from '@/hooks/useMovementData'",
          "METRIC_DEFINITIONS from '@/constants/metricTypes'"
        ],
        "main_component": "GenericCurveWidget - orchestrates three panels",
        "sub_components": [
          "LeftPanel - asset, movement, layer selection",
          "CenterPanel - graph rendering",
          "RightPanel - contextual insights",
          "ConfigurationModal - settings dialog",
          "ThresholdEditor - inline threshold editing",
          "ExportDialog - export configuration"
        ],
        "custom_hooks": [
          "useGreyingRules - compute greyed out items based on mode and selection",
          "useChartData - transform movement data to chart-ready format",
          "useCommonUnitEnforcement - enforce common unit rule in multi-asset mode"
        ],
        "state_management": "Local state for UI, Redux/Zustand for selections and preferences"
      }
    },

    "component_005_macro_statistics_widget": {
      "component_name": "MacroStatisticsWidget",
      "file_path": "src/components/assets-analytics/MacroStatisticsWidget.tsx",

      "purpose": "Long-term trend analysis widget showing time-stamp-based evolution curves for macro-level metrics",

      "props_interface": {
        "selectedAssets": "Asset[]",
        "selectedMetric": "MacroMetricType",
        "onMetricChange": "(metric: MacroMetricType) => void",
        "timeRange": "{ start: Date, end: Date }",
        "aggregationLevel": "'raw' | 'daily' | 'weekly' | 'monthly'",
        "onAggregationChange": "(level: AggregationLevel) => void"
      },

      "supported_metrics": [
        {
          "id": "movement_duration",
          "label": "Movement Duration",
          "unit": "seconds",
          "y_axis_label": "Duration (s)",
          "chart_type": "line",
          "calculation": "End timestamp - start timestamp per movement",
          "use_case": "Track if movements slowing down over time"
        },
        {
          "id": "health_indicator",
          "label": "Health Indicator",
          "unit": "score (0-100)",
          "y_axis_label": "Health Score",
          "chart_type": "line",
          "calculation": "Post-movement health score from CBM model",
          "use_case": "Track asset health evolution and degradation",
          "thresholds": {
            "warning": 70,
            "critical": 50,
            "display": "Horizontal dashed lines on chart"
          }
        },
        {
          "id": "energy_consumption",
          "label": "Energy Consumption",
          "unit": "joules",
          "y_axis_label": "Energy (J)",
          "chart_type": "line",
          "calculation": "Integral of power over movement duration",
          "use_case": "Identify energy efficiency trends"
        },
        {
          "id": "reconstruction_error",
          "label": "Reconstruction Error",
          "unit": "error value",
          "y_axis_label": "Reconstruction Error",
          "chart_type": "line",
          "calculation": "CBM model reconstruction error per movement",
          "use_case": "Track model accuracy and behavioral drift"
        },
        {
          "id": "movement_count",
          "label": "Movement Count",
          "unit": "count",
          "y_axis_label": "Count",
          "chart_type": "bar",
          "calculation": "Number of movements per time period",
          "use_case": "Track operational activity patterns"
        }
      ],

      "widget_layout": {
        "structure": "Three-panel layout similar to curve widget",

        "left_panel": {
          "width": "20%",
          "sections": [
            {
              "id": "metric_selector",
              "label": "Select Metric",
              "component": "RadioGroup",
              "options": "supported_metrics",
              "default": "health_indicator",
              "behavior": "Single metric displayed at a time for clarity"
            },
            {
              "id": "asset_selector",
              "label": "Assets to Compare",
              "component": "CheckboxList",
              "source": "selectedAssets from table",
              "selection_type": "Multi-select",
              "limit": 10,
              "limit_warning": "Recommend max 5-10 assets for readability",
              "color_assignment": "Each asset assigned distinct color for trend line"
            },
            {
              "id": "time_range",
              "label": "Time Range",
              "component": "DateRangePicker",
              "linked_to": "Global time explorer",
              "presets": ["Last 7d", "Last 30d", "Last 90d", "Last 6mo", "Last year", "Custom"],
              "default": "Last 30d"
            },
            {
              "id": "aggregation",
              "label": "Aggregation",
              "component": "Select",
              "options": ["Raw data points", "Daily average", "Weekly average", "Monthly average"],
              "default": "Raw data points",
              "purpose": "Reduce noise for long time ranges"
            }
          ]
        },

        "center_panel": {
          "width": "60%",
          "component": "TimeSeriesTrendChart",
          "chart_library": "Recharts or Chart.js",

          "axes": {
            "x_axis": {
              "label": "Date/Time",
              "type": "time",
              "format": "Auto-adjusted (hours, days, weeks, months) based on time range",
              "grid": true
            },
            "y_axis": {
              "label": "Dynamic based on selected metric",
              "type": "linear",
              "domain": "Auto-adjusted based on data range",
              "grid": true
            }
          },

          "trend_lines": {
            "style": "Solid line connecting data points",
            "width": 2,
            "markers": "Visible circle markers at each data point",
            "colors": "Distinct color per asset from palette",
            "opacity": 1,
            "legend": {
              "position": "bottom",
              "interactive": true,
              "click_behavior": "Toggle asset visibility"
            }
          },

          "threshold_lines": {
            "condition": "selectedMetric === 'health_indicator'",
            "warning_threshold": {
              "value": 70,
              "color": "#F59E0B",
              "style": "dashed",
              "label": "Warning"
            },
            "critical_threshold": {
              "value": 50,
              "color": "#EF4444",
              "style": "dashed",
              "label": "Critical"
            }
          },

          "drift_detection_overlay": {
            "enabled": true,
            "detection_algorithm": "AI/rule-based drift detection",
            "visual_treatment": "Shaded region with annotation",
            "interaction": "Click region to see drift details in right panel",
            "example": "Highlight period where health dropped >10% in 7 days"
          },

          "interactions": {
            "zoom": "Mouse wheel or pinch to zoom time range",
            "pan": "Click and drag to pan along time axis",
            "tooltip": {
              "content": [
                "Date/time",
                "Metric value",
                "Asset name",
                "Movement count (if aggregated)"
              ]
            },
            "reset_view": "Reset zoom button in toolbar"
          },

          "empty_state": {
            "condition": "No data available",
            "display": "Message: 'No data available for selected metric and time range'",
            "action": "Expand time range or select different metric"
          },

          "loading_state": {
            "display": "Skeleton chart with loading spinner",
            "message": "Loading trend data..."
          }
        },

        "right_panel": {
          "width": "20%",
          "sections": [
            {
              "id": "summary_statistics",
              "label": "Summary Statistics",
              "content": [
                { "metric": "Mean", "calculation": "Average value across time range" },
                { "metric": "Median", "calculation": "Middle value" },
                { "metric": "Min", "calculation": "Minimum value with date" },
                { "metric": "Max", "calculation": "Maximum value with date" },
                { "metric": "Std Dev", "calculation": "Standard deviation" },
                { "metric": "Trend", "calculation": "Linear regression slope", "visual": "Arrow icon (up/down/flat)" }
              ],
              "display_format": "Label: Value",
              "updates": "When metric or asset selection changes"
            },
            {
              "id": "detected_drifts",
              "label": "Detected Drifts",
              "content": "List of detected performance drifts",
              "item_format": "Date range + drift description + severity",
              "example": "Jan 15-22: Health decreased 15% (Warning)",
              "click_action": "Zoom chart to drift region and highlight",
              "empty_state": "No drifts detected"
            },
            {
              "id": "anomalies",
              "label": "Anomalies",
              "content": "List of statistical outliers",
              "detection": "Values beyond 2 standard deviations from mean",
              "item_format": "Date + value + deviation",
              "click_action": "Zoom chart to anomaly",
              "empty_state": "No anomalies detected"
            },
            {
              "id": "asset_ranking",
              "label": "Asset Ranking",
              "content": "Rank assets by selected metric",
              "sort_options": ["Best to worst", "Worst to best"],
              "display_format": "Rank. Asset name - Average value",
              "example": "1. Asset A - 95%, 2. Asset B - 88%"
            }
          ]
        }
      },

      "multi_asset_comparison": {
        "overlay_display": "All selected assets' trend lines on same chart with distinct colors",
        "normalization": {
          "enabled": true,
          "toggle_position": "Left panel below aggregation selector",
          "options": [
            { "value": "none", "label": "None (raw values)" },
            { "value": "percentage", "label": "Percentage of max" },
            { "value": "zscore", "label": "Z-score normalization" }
          ],
          "default": "none",
          "use_case": "Compare assets with different scales"
        },
        "reference_baseline": {
          "enabled": true,
          "selector": "Dropdown to choose reference asset",
          "display": "Reference asset as solid line, others as dashed with +/- deviation values",
          "use_case": "Show deviation from reference/gold standard asset"
        }
      },

      "fleet_drift_detection": {
        "algorithm": "Compare each asset's trend to fleet average or reference asset",
        "trigger_conditions": [
          "Asset health drops >10% below fleet average",
          "Asset shows declining trend while fleet stable",
          "Asset value exceeds threshold for >3 consecutive data points"
        ],
        "visual_feedback": "Highlight diverging asset with warning icon in legend",
        "alert_generation": "Generate alert if drift exceeds configured threshold",
        "alert_routing": "Route to alarm system for operator notification"
      },

      "export_functionality": {
        "button_position": "Top-right toolbar",
        "formats": ["CSV", "Excel", "JSON"],
        "scope_options": [
          "Visible time range only",
          "Full dataset for selected metric and assets",
          "Include summary statistics"
        ],
        "filename_pattern": "macro_stats_[metric]_[date_range].csv"
      },

      "integration_with_time_explorer": {
        "bidirectional_sync": true,
        "behavior": "Changing time range in time explorer updates macro widget and vice versa",
        "use_case": "Correlate macro trends with specific events or maintenance activities logged in system"
      },

      "accessibility": {
        "keyboard_navigation": "Tab through controls, arrow keys within lists",
        "screen_reader": "Announce metric changes, trend descriptions, anomaly alerts",
        "chart_accessibility": "Provide data table alternative for screen readers"
      },

      "code_structure": {
        "imports": [
          "React, useState, useEffect, useMemo from 'react'",
          "Recharts components (LineChart, BarChart, Line, Bar, XAxis, YAxis, etc.)",
          "UI components from '@/components/ui'",
          "Icons from 'lucide-react'",
          "useMacroStatistics from '@/hooks/useMacroStatistics'",
          "MACRO_METRIC_DEFINITIONS from '@/constants/macroMetrics'"
        ],
        "main_component": "MacroStatisticsWidget",
        "sub_components": [
          "LeftPanel - metric, asset, time, aggregation selection",
          "CenterPanel - trend chart rendering",
          "RightPanel - statistics, drifts, anomalies, ranking",
          "DriftDetailsModal - detailed drift analysis"
        ],
        "custom_hooks": [
          "useDriftDetection - detect and annotate drifts",
          "useAnomalyDetection - detect statistical outliers",
          "useNormalization - normalize data for comparison"
        ]
      }
    },

    "component_006_map_view": {
      "component_name": "MapView",
      "file_path": "src/components/assets-analytics/MapView.tsx",

      "purpose": "Provide spatial context for asset distribution and status, synchronized with table selection",

      "props_interface": {
        "assets": "Asset[]",
        "selectedAssetIds": "string[]",
        "onSelectionChange": "(assetIds: string[]) => void",
        "onAssetClick": "(assetId: string) => void",
        "filters": "GlobalFilters"
      },

      "map_library": "Mapbox GL JS, Leaflet, or Google Maps",

      "features": {
        "asset_markers": {
          "icon": "Asset type-specific icon (PM, SIG, TC)",
          "color": "Status-based (green=OK, amber=warning, red=critical)",
          "size": "Scaled by importance or severity",
          "cluster": {
            "enabled": true,
            "zoom_threshold": "Cluster markers when zoomed out beyond threshold",
            "cluster_icon": "Circle with count badge",
            "cluster_color": "Aggregate status (worst status in cluster)",
            "click_behavior": "Zoom in to separate markers"
          }
        },

        "status_overlay": {
          "heatmap": {
            "enabled": "Optional toggle",
            "data": "Concentration of critical/warning assets",
            "color_gradient": "Green (OK) to red (critical)",
            "intensity": "Based on asset density and severity"
          },
          "boundary_highlighting": "Highlight area/station polygons with high alarm counts"
        },

        "interactions": {
          "click_marker": "Select asset (updates table selection and widgets)",
          "hover_marker": {
            "tooltip_content": [
              "Asset name",
              "Asset type",
              "Status badge",
              "Active alarm count",
              "Last activity"
            ]
          },
          "multi_select": {
            "method": "Shift+click or lasso selection tool",
            "behavior": "Select multiple assets, update table"
          },
          "zoom_controls": "Zoom in/out buttons + mouse wheel",
          "pan": "Click and drag to pan map"
        },

        "filtering": {
          "behavior": "Map respects global filters (asset type, status, etc.)",
          "visual_feedback": "Filtered-out assets hidden or greyed out on map"
        }
      },

      "synchronization_with_table": {
        "table_to_map": {
          "trigger": "Asset selected in table",
          "behavior": "Highlight corresponding marker, pan map to center on marker if out of view"
        },
        "map_to_table": {
          "trigger": "Marker selected on map",
          "behavior": "Highlight row in table, scroll table to show row if out of view"
        },
        "bidirectional": true,
        "state_sync": "Selection state shared via Redux/Zustand"
      },

      "view_toggle": {
        "component": "SegmentedControl",
        "position": "Above map/table area",
        "options": ["Table View", "Map View"],
        "default": "Table View",
        "behavior": "Toggle between rendering AssetTable or MapView component"
      },

      "layout": {
        "desktop": "Full-width map with controls overlay",
        "tablet": "Same as desktop",
        "mobile": "Full-screen map with floating controls"
      },

      "styling": {
        "container": "relative w-full h-[600px] rounded-lg overflow-hidden shadow-md",
        "controls": "absolute top-4 right-4 z-10 flex flex-col gap-2",
        "legend": "absolute bottom-4 left-4 z-10 bg-white p-3 rounded-md shadow-md",
        "tooltip": "absolute z-20 bg-gray-900 text-white p-2 rounded-md text-sm pointer-events-none"
      },

      "empty_state": {
        "condition": "No assets have location data",
        "display": "Message: 'No asset location data available'",
        "fallback": "Show table view instead"
      },

      "loading_state": {
        "display": "Map skeleton with loading spinner",
        "message": "Loading map..."
      },

      "accessibility": {
        "keyboard_navigation": "Tab to map, arrow keys to pan, +/- to zoom",
        "screen_reader": "Announce asset count, selected assets, zoom level changes",
        "alternative": "Provide table view as accessible alternative"
      },

      "code_structure": {
        "imports": [
          "React, useEffect, useRef, useState from 'react'",
          "mapboxgl from 'mapbox-gl' or Leaflet",
          "Icons from 'lucide-react'",
          "useAssetSelection from '@/hooks/useAssetSelection'"
        ],
        "map_initialization": "Initialize map on component mount with center and zoom",
        "marker_rendering": "Create marker for each asset, update on assets prop change",
        "event_handling": "Listen to marker click events, emit selection changes",
        "cleanup": "Remove map instance on component unmount"
      }
    }
  },

  "responsive_design_specifications": {
    "breakpoints": {
      "mobile": "0-767px",
      "tablet": "768px-1279px",
      "desktop": "1280px-1919px",
      "wide": "1920px+"
    },

    "layout_adjustments": {
      "mobile": {
        "global_kpi_header": "Grid 2 columns, 3 rows",
        "filter_context_bar": "Stack filters vertically, mode toggle at top",
        "asset_table": "Transform to card-based list view with key info only",
        "generic_curve_widget": {
          "layout": "Stack panels vertically (left, center, right)",
          "left_panel": "Collapsible accordion sections",
          "center_panel": "Full-width graph, reduced height",
          "right_panel": "Collapsible, default collapsed"
        },
        "macro_statistics_widget": "Same vertical stacking as curve widget",
        "map_view": "Full-screen with floating controls"
      },

      "tablet": {
        "global_kpi_header": "Grid 3 columns, 2 rows",
        "filter_context_bar": "Wrap filters to 2 rows",
        "asset_table": "Horizontal scroll enabled, sticky first column",
        "generic_curve_widget": {
          "layout": "Maintain three-panel, may reduce left/right panel width",
          "collapsible_panels": "Left and right panels collapsible to maximize graph space"
        },
        "macro_statistics_widget": "Same as generic curve widget",
        "map_view": "Full-width with sidebar controls"
      },

      "desktop": {
        "all_components": "Full desktop layout as specified in component specs"
      },

      "wide": {
        "all_components": "Maximize use of horizontal space, potentially larger graphs and more data visible"
      }
    },

    "touch_optimization": {
      "mobile_tablet": [
        "Increase touch target sizes to minimum 44x44px",
        "Add touch gestures (swipe, pinch-to-zoom) for graphs and map",
        "Use bottom sheet modals instead of centered modals for better thumb reach",
        "Sticky headers for tables with horizontal scroll"
      ]
    },

    "performance_for_mobile": [
      "Reduce initial data load (load fewer assets, paginate)",
      "Lazy load images and icons",
      "Use CSS transforms for animations (hardware accelerated)",
      "Minimize JavaScript bundle size with code splitting"
    ]
  },

  "user_interaction_flows": {
    "flow_001_basic_asset_analysis": {
      "steps": [
        "1. User lands on Assets Analytics page",
        "2. Page loads with default filters (all types, last 7 days, all statuses)",
        "3. Asset table displays filtered fleet",
        "4. User searches for specific asset in table search",
        "5. User clicks asset row to select it",
        "6. Asset selected, widgets below update to show empty state prompting movement selection",
        "7. User selects one or more movements in Generic Curve Widget left panel",
        "8. Curve graph renders with selected movement data",
        "9. User toggles data layers (voltage, current) to view metrics",
        "10. User zooms into specific region of curve for detailed inspection",
        "11. User clicks export button to download curve data as CSV"
      ]
    },

    "flow_002_multi_asset_comparison": {
      "steps": [
        "1. User applies filter to show only Point Machines",
        "2. User switches to Multi-Asset comparison mode",
        "3. User selects 3 assets from table (checkboxes)",
        "4. Asset table highlights selected rows",
        "5. Generic Curve Widget left panel shows 3 assets with movement dropdown per asset",
        "6. User selects one movement for each asset (same time period)",
        "7. User enables 'Voltage' data layer",
        "8. Common-unit enforcement greys out non-voltage layers",
        "9. Graph renders 3 voltage curves overlaid (one per asset)",
        "10. User identifies Asset B has anomalous voltage spike",
        "11. User clicks Asset B's action menu in table and selects 'View alarms'",
        "12. Navigate to Alarm Detail View for Asset B with context preserved"
      ]
    },

    "flow_003_long_term_trend_analysis": {
      "steps": [
        "1. User selects 5 similar assets from table",
        "2. User scrolls down to Macro-Statistics Widget",
        "3. User selects 'Health Indicator' metric",
        "4. User sets time range to 'Last 90 days'",
        "5. Trend chart renders showing health evolution for 5 assets",
        "6. User notices Asset C has declining health trend",
        "7. Drift detection highlights period where Asset C health dropped",
        "8. User clicks highlighted drift region",
        "9. Right panel shows drift details: 'Health decreased 15% in 7 days starting March 10'",
        "10. User clicks Asset C in table to view detailed movement curves",
        "11. User compares Asset C recent movements to reference curve from before drift",
        "12. User identifies increased current draw as likely cause",
        "13. User adds annotation or triggers maintenance work order (if integrated)"
      ]
    },

    "flow_004_threshold_management": {
      "steps": [
        "1. User filters to show only Signals",
        "2. User selects a Signal asset",
        "3. User selects a recent movement",
        "4. Generic Curve Widget renders voltage curve",
        "5. User toggles 'Thresholds' layer to visible",
        "6. Upper and lower threshold lines appear on graph",
        "7. User double-clicks upper threshold line to edit",
        "8. Inline input field appears with current value",
        "9. User enters new threshold value and saves",
        "10. Threshold line updates immediately on graph",
        "11. Backend API called to save new threshold",
        "12. Confirmation toast: 'Threshold updated successfully'",
        "13. Audit log records user, timestamp, old/new values"
      ]
    },

    "flow_005_navigation_from_map": {
      "steps": [
        "1. User viewing Map View (separate page or within Assets Analytics)",
        "2. User sees cluster of red (critical) markers in specific area",
        "3. User zooms in to separate markers",
        "4. User clicks marker for Asset X",
        "5. Context menu appears: 'View Details', 'View Analytics'",
        "6. User clicks 'View Analytics'",
        "7. Navigate to Assets Analytics page",
        "8. URL includes assetId parameter",
        "9. Page loads with Asset X pre-selected in table",
        "10. Widgets auto-populate with Asset X data",
        "11. User continues analysis from this context"
      ]
    },

    "flow_006_export_workflow": {
      "steps": [
        "1. User has selected 2 assets with 3 movements each in Single-Asset mode (or appropriate multi-asset setup)",
        "2. User has enabled voltage and current layers",
        "3. User clicks Export button in Generic Curve Widget toolbar",
        "4. Export configuration modal opens",
        "5. User selects format: Excel",
        "6. User selects scope: All selected movements",
        "7. User checks 'Include metadata' option",
        "8. User clicks Download button",
        "9. Excel file generated with sheets: 'Movement Data', 'Asset Metadata', 'Thresholds'",
        "10. File downloads to user's device: 'asset_X_movements_2024-03-15.xlsx'",
        "11. Export event logged for audit trail"
      ]
    }
  },

  "state_persistence_and_url_management": {
    "url_parameters": {
      "assetId": "Pre-select asset(s) by ID",
      "mode": "Set comparison mode ('single' or 'multi')",
      "timeRange": "Set time range filter",
      "filters": "Encode filter state",
      "view": "Set initial view ('table' or 'map')",
      "metrics": "Pre-enable specific metrics in curve widget"
    },

    "example_urls": [
      "/assets-analytics?assetId=PM12345&mode=single&timeRange=7d",
      "/assets-analytics?assetId=SIG001,SIG002,SIG003&mode=multi&metrics=voltage",
      "/assets-analytics?filters=type:PM,status:critical&view=map"
    ],

    "local_storage_persistence": {
      "user_preferences": {
        "table_column_visibility": "Persist which columns user has hidden",
        "table_column_order": "Persist user's custom column order",
        "default_comparison_mode": "Remember user's preferred mode",
        "chart_colors": "Persist custom color selections",
        "default_time_range": "Remember preferred time range"
      },
      "storage_key_pattern": "assets_analytics_[userId]_[preferenceType]"
    },

    "session_storage": {
      "navigation_context": "Store originating page/view for back navigation",
      "filter_state": "Temporarily store filter state during navigation",
      "scroll_position": "Restore scroll position when returning to page"
    }
  },

  "error_handling_and_edge_cases": {
    "api_errors": {
      "network_error": {
        "display": "Toast notification: 'Network error. Please check your connection and try again.'",
        "action": "Retry button",
        "logging": "Log error details to monitoring service"
      },
      "authorization_error": {
        "display": "Toast notification: 'You do not have permission to access this resource.'",
        "action": "Redirect to login or display contact admin message"
      },
      "data_not_found": {
        "display": "Empty state with message: 'No data found for selected asset/movement.'",
        "action": "Clear selection or choose different asset"
      },
      "server_error": {
        "display": "Error message: 'Server error occurred. Please try again later.'",
        "action": "Retry button, fallback to cached data if available"
      }
    },

    "edge_cases": {
      "no_assets_in_system": {
        "condition": "User has no accessible assets",
        "display": "Empty state: 'No assets available. Contact your administrator.'",
        "action": "Provide support contact link"
      },
      "asset_with_no_movements": {
        "condition": "Selected asset has no movement history",
        "display": "Empty state in curve widget: 'No movements recorded for this asset.'",
        "action": "Suggest expanding time range or checking asset status"
      },
      "corrupted_movement_data": {
        "condition": "Movement data fails validation",
        "display": "Error badge on movement in list: 'Data corrupted'",
        "action": "Skip rendering, log error, notify user"
      },
      "browser_compatibility": {
        "condition": "User on unsupported browser (e.g., IE11)",
        "display": "Banner: 'This application works best on modern browsers. Please upgrade to Chrome, Firefox, or Edge.'",
        "action": "Provide browser download links"
      },
      "viewport_too_small": {
        "condition": "Viewport width < 360px",
        "display": "Warning banner: 'Screen size too small for optimal experience. Some features may be limited.'",
        "behavior": "Graceful degradation to minimal mobile view"
      },
      "too_many_selections": {
        "condition": "User selects 20+ movements in single-asset mode",
        "display": "Warning modal: 'Selecting too many movements may impact performance. Recommended maximum is 8.'",
        "action": "Allow user to proceed or cancel"
      }
    }
  },

  "security_and_permissions": {
    "authentication": {
      "required": true,
      "method": "SSO integration or token-based auth",
      "token_storage": "HttpOnly cookie or secure localStorage",
      "token_refresh": "Silent refresh before expiration"
    },

    "authorization": {
      "asset_access": "User can only view assets they have permission for",
      "movement_data": "User must have read permission for movement data",
      "threshold_editing": "Restricted to users with 'edit_thresholds' permission",
      "data_export": "May be restricted based on data classification",
      "admin_features": "System configuration reserved for admin role"
    },

    "data_protection": {
      "pii_handling": "Ensure no PII in logs or analytics",
      "data_encryption": "Use HTTPS for all API calls",
      "audit_logging": "Log all data access, exports, and threshold edits with user ID and timestamp"
    },

    "rate_limiting": {
      "api_calls": "Implement rate limiting to prevent abuse",
      "export_limit": "Limit number of exports per user per time period"
    }
  },

  "testing_strategy": {
    "unit_tests": {
      "coverage_target": "80%+",
      "focus_areas": [
        "State management logic (Redux slices/Zustand stores)",
        "Data transformation utilities",
        "Greying-out rule engine",
        "Chart data formatting",
        "Validation functions"
      ],
      "tools": "Jest, React Testing Library"
    },

    "component_tests": {
      "test_scenarios": [
        "KPI cards render correct values",
        "Filter bar applies filters correctly",
        "Asset table selection works in single and multi mode",
        "Curve widget renders correct curves based on selection",
        "Macro widget displays trends correctly",
        "Greying-out logic applied correctly"
      ],
      "tools": "React Testing Library, Storybook for visual testing"
    },

    "integration_tests": {
      "test_flows": [
        "Asset selection → movement selection → curve rendering",
        "Mode switch → UI reorganization → selection validation",
        "Filter change → table update → widget update",
        "Export workflow end-to-end"
      ],
      "tools": "Cypress or Playwright"
    },

    "e2e_tests": {
      "critical_paths": [
        "User login → navigate to Assets Analytics → select asset → view curves → export data",
        "Multi-asset comparison workflow",
        "Threshold editing workflow",
        "Navigation from map to analytics page"
      ],
      "tools": "Cypress or Playwright with visual regression testing"
    },

    "performance_tests": {
      "scenarios": [
        "Load page with 1000 assets in table",
        "Render 8 curves simultaneously",
        "Apply multiple filters rapidly",
        "Export large dataset (10,000 data points)"
      ],
      "metrics": [
        "Page load time < 2s",
        "Table render time < 2s",
        "Widget update time < 500ms",
        "Scroll FPS = 60"
      ],
      "tools": "Lighthouse, WebPageTest, custom performance monitoring"
    },

    "accessibility_tests": {
      "automated": "Run axe-core or WAVE on all pages",
      "manual": [
        "Keyboard-only navigation test",
        "Screen reader test (NVDA, JAWS, VoiceOver)",
        "Color contrast verification",
        "Focus management verification"
      ]
    }
  },

  "deployment_and_devops": {
    "build_process": {
      "build_tool": "Vite or Next.js",
      "typescript_compilation": "Strict mode enabled",
      "bundling": "Code splitting by route and component",
      "minification": "Terser for JS, cssnano for CSS",
      "source_maps": "Generated for production debugging"
    },

    "environment_configuration": {
      "environments": ["Development", "Staging", "Production"],
      "environment_variables": [
        "API_BASE_URL",
        "AUTH_ENDPOINT",
        "MAP_API_KEY",
        "FEATURE_FLAGS",
        "LOG_LEVEL"
      ],
      "config_management": ".env files with environment-specific values"
    },

    "ci_cd_pipeline": {
      "version_control": "Git with feature branch workflow",
      "ci_tool": "GitHub Actions, GitLab CI, or Jenkins",
      "pipeline_steps": [
        "Code checkout",
        "Install dependencies",
        "Run linters (ESLint, Prettier)",
        "Run type checking (TypeScript)",
        "Run unit tests",
        "Run integration tests",
        "Build application",
        "Run E2E tests on build",
        "Deploy to environment",
        "Run smoke tests"
      ],
      "deployment_strategy": "Blue-green or rolling deployment",
      "rollback_plan": "Automated rollback on failed health checks"
    },

    "monitoring_and_observability": {
      "error_tracking": "Sentry or similar for JavaScript error tracking",
      "performance_monitoring": "Application performance monitoring (APM) tool",
      "user_analytics": "Track feature usage, user flows, conversion funnels",
      "logging": {
        "client_side": "Log critical errors to backend logging service",
        "server_side": "Structured logging with correlation IDs",
        "log_levels": "DEBUG, INFO, WARN, ERROR"
      },
      "dashboards": "Grafana or similar for real-time monitoring dashboards",
      "alerts": "Configure alerts for error rate spikes, performance degradation, downtime"
    },

    "feature_flags": {
      "tool": "LaunchDarkly, Flagsmith, or custom implementation",
      "use_cases": [
        "Gradual rollout of new features",
        "A/B testing of UI variations",
        "Emergency kill switch for problematic features",
        "User-segment-specific features"
      ]
    }
  },

  "documentation_requirements": {
    "code_documentation": {
      "inline_comments": "Document complex logic, algorithms, workarounds",
      "jsdoc_comments": "All public functions, components, and types",
      "readme_files": "README.md in each major directory explaining purpose and structure"
    },

    "user_documentation": {
      "user_guide": "Comprehensive guide covering all features and workflows",
      "video_tutorials": "Screencasts demonstrating key workflows",
      "tooltips": "Contextual help tooltips throughout interface",
      "faq": "Frequently asked questions and troubleshooting"
    },

    "developer_documentation": {
      "architecture_doc": "High-level system architecture and design decisions",
      "api_documentation": "API endpoints, request/response formats, authentication",
      "component_library": "Storybook or similar for component documentation",
      "setup_guide": "Local development setup instructions",
      "contribution_guide": "Guidelines for contributing code, code style, PR process"
    }
  },

  "future_enhancements": {
    "phase_2_features": [
      {
        "feature": "AI-Powered Insights Panel",
        "description": "Suggest maintenance actions based on detected patterns",
        "examples": [
          "Recommend maintenance for assets with declining health",
          "Predict failures before they occur",
          "Suggest optimal maintenance schedules"
        ]
      },
      {
        "feature": "Custom Dashboards",
        "description": "Allow users to create and save custom dashboard layouts",
        "capabilities": [
          "Drag-and-drop widget arrangement",
          "Save multiple named layouts",
          "Share layouts with team members"
        ]
      },
      {
        "feature": "Collaborative Annotations",
        "description": "Enable team collaboration on diagnostics",
        "capabilities": [
          "Add annotations to specific points on curves",
          "Comment threads on anomalies",
          "Share analysis views via link",
          "@mention team members"
        ]
      },
      {
        "feature": "Mobile App",
        "description": "Dedicated mobile app for field technicians",
        "features": [
          "View critical asset status",
          "Receive push notifications for alarms",
          "Quick data entry for maintenance logs",
          "Offline mode with sync"
        ]
      },
      {
        "feature": "Predictive Analytics",
        "description": "Integrate ML models for predictive maintenance",
        "visualization": [
          "Show predicted health trajectory",
          "Forecast when maintenance will be needed",
          "Confidence intervals on predictions"
        ]
      },
      {
        "feature": "Advanced Filtering",
        "description": "Complex multi-condition filters with save/share",
        "capabilities": [
          "Boolean logic filters (AND/OR/NOT)",
          "Save filter presets",
          "Share filter configurations with team"
        ]
      }
    ]
  },

  "acceptance_criteria": {
    "functional": [
      "✓ Page loads successfully with 1000 assets in table within 2 seconds",
      "✓ Asset table supports search, sort, filter, and multi-select for large datasets",
      "✓ Single-asset mode allows multi-movement selection and comparison",
      "✓ Multi-asset mode enforces one movement per asset and common-unit comparison",
      "✓ Mode switching triggers UI reorganization and greying-out logic correctly",
      "✓ Generic Curve Widget renders all supported metrics (voltage, current, position, RMS, health, reconstruction error) correctly",
      "✓ Data typing system adapts rendering for negative RMS values for Track Circuits",
      "✓ Thresholds display and edit correctly for Signals",
      "✓ Reference curve overlay works correctly",
      "✓ Macro-Statistics Widget displays time-series trends correctly",
      "✓ Health Indicator calculated and displayed correctly in all contexts",
      "✓ Drift detection highlights anomalies and declining trends",
      "✓ Map view synchronizes with table selection bidirectionally",
      "✓ Export functionality generates correct files in CSV, Excel, and JSON formats",
      "✓ Multi-path navigation (from map, alarms, cards) works with context preservation",
      "✓ URL parameters correctly encode and restore page state",
      "✓ User preferences persist across sessions"
    ],

    "non_functional": [
      "✓ Page responsive across mobile (375px), tablet (768px), desktop (1280px), and wide (1920px) viewports",
      "✓ All interactive elements keyboard accessible",
      "✓ WCAG 2.1 AA accessibility compliance verified",
      "✓ Page load performance meets targets (< 2s)",
      "✓ Table virtualization maintains 60fps scrolling with 1000+ rows",
      "✓ Chart rendering smooth with 8 simultaneous curves",
      "✓ Filter application responds within 200ms",
      "✓ No console errors in production build",
      "✓ TypeScript strict mode enabled with no type errors",
      "✓ Unit test coverage > 80%",
      "✓ E2E tests cover all critical user flows",
      "✓ Security audit passed (no critical vulnerabilities)",
      "✓ Cross-browser compatibility verified (Chrome, Firefox, Safari, Edge)"
    ],

    "ux_quality": [
      "✓ Greyed-out states clearly communicate why options unavailable",
      "✓ Loading states provide clear feedback during data fetching",
      "✓ Error messages are clear and actionable",
      "✓ Empty states guide user to next action",
      "✓ Visual hierarchy clear and consistent",
      "✓ Color usage semantic and accessible",
      "✓ Animations smooth and purposeful (not distracting)",
      "✓ Responsive layout maintains usability on all devices",
      "✓ User can complete critical workflows without confusion",
      "✓ Tooltips and help text provide sufficient guidance"
    ]
  },

  "ai_generation_instructions": {
    "target_ai_systems": [
      "Lovable",
      "v0.dev",
      "Bolt.new",
      "Cursor AI",
      "GitHub Copilot Workspace",
      "GPT Engineer"
    ],

    "generation_approach": {
      "step_1": "Generate project scaffold with folder structure, package.json, tsconfig.json",
      "step_2": "Generate TypeScript type definitions for all entities (Asset, Movement, Metric, etc.)",
      "step_3": "Generate constants (asset types, metric types, colors, thresholds)",
      "step_4": "Generate utility functions (data typing, greying logic, chart helpers)",
      "step_5": "Generate state management (Redux slices or Zustand stores)",
      "step_6": "Generate custom hooks (useAssetSelection, useComparisonMode, useMovementData, useGreyingRules)",
      "step_7": "Generate shared UI components (KPICard, StatusBadge, MetricToggle, ExportButton)",
      "step_8": "Generate page-specific components in order: GlobalKPIHeader → FilterContextBar → AssetTable → GenericCurveWidget → MacroStatisticsWidget → MapView",
      "step_9": "Generate main page component that orchestrates all widgets",
      "step_10": "Generate API service layer with mock data or real endpoints",
      "step_11": "Generate tests (unit tests for critical logic, component tests for key components)",
      "step_12": "Generate documentation (README, component docs, user guide outline)"
    },

    "code_quality_requirements": [
      "Use TypeScript with strict mode",
      "Follow functional component pattern with hooks",
      "Implement proper error boundaries",
      "Use memoization (useMemo, useCallback) for performance",
      "Implement loading and error states for all async operations",
      "Use semantic HTML5 elements",
      "Ensure accessibility (ARIA labels, keyboard navigation)",
      "Follow consistent naming conventions (camelCase for variables, PascalCase for components)",
      "Keep components focused and single-purpose",
      "Extract reusable logic into custom hooks",
      "Document complex logic with comments",
      "Use descriptive variable and function names"
    ],

    "styling_requirements": [
      "Use Tailwind CSS for styling",
      "Define custom design tokens for colors, spacing, typography",
      "Implement dark mode support",
      "Ensure responsive design at all breakpoints",
      "Use consistent spacing scale (4px, 8px, 16px, 24px, 32px)",
      "Follow color semantics (green=success, red=danger, amber=warning, blue=info)",
      "Maintain sufficient color contrast for accessibility",
      "Use CSS transitions for smooth state changes",
      "Avoid inline styles; use Tailwind classes or CSS modules"
    ],

    "performance_requirements": [
      "Implement code splitting by route",
      "Lazy load heavy components (charts, map)",
      "Use React.memo for expensive components",
      "Implement virtualization for large lists (TanStack Virtual)",
      "Debounce expensive operations (search, filter)",
      "Optimize bundle size (analyze with webpack-bundle-analyzer)",
      "Use CDN for static assets",
      "Implement service worker for offline capability (optional)",
      "Minimize re-renders with proper dependency arrays"
    ],

    "testing_requirements": [
      "Generate unit tests for all utility functions",
      "Generate component tests for all major components",
      "Ensure tests cover happy path, error cases, and edge cases",
      "Use React Testing Library best practices (query by role, not implementation details)",
      "Mock API calls in tests",
      "Test accessibility with jest-axe",
      "Aim for >80% code coverage"
    ],

    "output_format": [
      "Generate complete, runnable code files",
      "Include proper imports and exports",
      "Add inline comments for complex logic",
      "Generate README with setup instructions",
      "Generate package.json with all dependencies",
      "Generate .env.example with required environment variables",
      "Organize code by feature/component in clean folder structure",
      "Ensure all generated code follows ESLint and Prettier rules"
    ]
  },

  "prompt_examples_for_ai": {
    "example_1_generate_asset_table": {
      "prompt": "Generate a React TypeScript component called AssetTable that:\n- Uses TanStack Table v8 with virtualization\n- Displays 11 columns as specified in component_003_asset_table\n- Implements single-select mode (radio) and multi-select mode (checkbox) based on comparisonMode prop\n- Implements greying-out logic based on greyedOutAssetIds prop\n- Includes column filtering, sorting, and global search\n- Styled with Tailwind CSS\n- Fully accessible with keyboard navigation\n- Includes loading and empty states",
      "expected_output": "Complete AssetTable.tsx file with TypeScript, proper prop types, all features implemented, styled with Tailwind, and accessible"
    },

    "example_2_generate_curve_widget": {
      "prompt": "Generate a React TypeScript component called GenericCurveWidget that:\n- Implements three-panel layout (left 20%, center 60%, right 20%)\n- Left panel has asset selector, movement selector (adapts to single/multi mode), data layer toggles, and reference curve controls\n- Center panel renders multi-line chart using Recharts with voltage, current, position, RMS, health indicator, and reconstruction error support\n- Right panel shows asset info, movement info, health KPIs, alerts, and drift insights\n- Implements mode-aware behaviors as specified in component_004_generic_curve_widget\n- Implements greying-out rules for metrics based on comparison mode and asset type\n- Styled with Tailwind CSS\n- Fully responsive\n- Includes configuration modal for threshold editing and export",
      "expected_output": "Complete GenericCurveWidget.tsx with all sub-components (LeftPanel, CenterPanel, RightPanel, ConfigurationModal), TypeScript types, Recharts integration, full feature implementation"
    },

    "example_3_generate_state_management": {
      "prompt": "Generate Redux Toolkit state management setup for Assets Analytics page including:\n- globalFiltersSlice (assetType, timeRange, status, areaStation, alarmSeverity filters)\n- assetSelectionSlice (selectedAssetIds, comparisonMode)\n- movementSelectionSlice (single mode and multi mode structures)\n- dataLayersSlice (enabledMetrics, thresholdVisible, reconstructionErrorMode, referenceCurveEnabled)\n- macroWidgetSlice (selectedMetric, timeRange, aggregationLevel)\n- userPreferencesSlice (tableColumnVisibility, tableColumnOrder, chartColors, defaultComparisonMode)\n- Include TypeScript types for all state\n- Include selectors for derived state (filteredAssets, availableMetrics, greyedOutAssets, greyedOutMetrics)\n- Set up store configuration with persistence middleware for userPreferences",
      "expected_output": "Complete Redux setup with slices, store.ts, TypeScript types, selectors, and persistence configuration"
    },

    "example_4_generate_greying_logic": {
      "prompt": "Generate a TypeScript utility module called greyingLogic.ts that:\n- Exports function computeGreyedOutAssets(assets, selectedAssetIds, comparisonMode) that returns array of asset IDs that should be greyed out\n- Exports function computeGreyedOutMetrics(enabledMetrics, selectedAssets, comparisonMode, assetTypes) that returns array of metric IDs that should be greyed out\n- Exports function computeGreyedOutMovements(movements, selectedMovementIds, comparisonMode, assetId) that returns array of movement IDs that should be greyed out\n- Implements all greying-out rules specified in the specification\n- Includes comprehensive JSDoc comments\n- Includes unit tests",
      "expected_output": "greyingLogic.ts with all functions, TypeScript types, JSDoc comments, and greyingLogic.test.ts with comprehensive test coverage"
    },

    "example_5_generate_main_page": {
      "prompt": "Generate the main Assets Analytics page component (AssetsAnalyticsPage.tsx) that:\n- Orchestrates all widgets (GlobalKPIHeader, FilterContextBar, AssetTable, GenericCurveWidget, MacroStatisticsWidget, optional MapView)\n- Connects to Redux store for state management\n- Implements URL parameter parsing and state restoration on mount\n- Implements state persistence to URL on state changes\n- Handles loading states for initial data fetch\n- Implements error boundaries\n- Fully responsive layout\n- Styled with Tailwind CSS",
      "expected_output": "Complete AssetsAnalyticsPage.tsx that ties all components together with proper state management, URL sync, and responsive layout"
    }
  }
}
```

---

## HOW TO USE THIS PROMPT

This mega JSON prompt is designed to be fed directly to AI code generation systems like **Lovable**, **v0**, **Bolt**, **Cursor**, or **GPT Engineer**. 

### Recommended Approach:

1. **Feed the entire JSON** to the AI system
2. **Request generation in phases** following the `ai_generation_instructions.generation_approach`
3. **Start with scaffolding** (types, constants, utilities)
4. **Progress to state management** and hooks
5. **Build components incrementally** (shared → page-specific)
6. **Integrate and test** each component as it's generated

### Example Prompts to AI:

**Phase 1:**
```
Using the provided mega JSON specification, generate the complete project scaffold including:
- Folder structure as specified
- package.json with all required dependencies
- tsconfig.json with strict mode
- All TypeScript type definitions from the "types" section
- All constants from the "constants" section
```

**Phase 2:**
```
Using the provided specification, generate all custom hooks:
- useAssetSelection
- useComparisonMode  
- useMovementData
- useGreyingRules
Include full TypeScript types and comprehensive JSDoc comments.
```

**Phase 3:**
```
Generate the AssetTable component following the complete specification in component_003_asset_table.
Ensure it includes:
- TanStack Table v8 with virtualization
- All 11 columns with proper rendering
- Single/multi select modes
- Greying-out logic
- Column filtering, sorting, search
- Tailwind CSS styling
- Full accessibility
- Loading and empty states
```

Continue this incremental approach through all components.

---

This specification contains **EVERY DETAIL** needed to build the complete Assets Analytics page from scratch. It's production-ready, comprehensive, and AI-optimized.

  {
  "page_name": "Assets Analytics",
  "version": "V2.0 - UX & System Enhancement",
  "goal": "Refine asset analysis workflows by simplifying selection, improving comparison clarity, and enhancing widget configurability while maintaining scalability for large fleets.",

  "major_updates": [
    "Removed asset removal system and replaced with standard table behavior",
    "Added collapsible contextual info panel",
    "Moved data layers and thresholds to right panel",
    "Added threshold settings entry point in widget",
    "Expanded global settings functionality",
    "Introduced clear-all actions",
    "Redesigned comparison system for clarity and guidance",
    "Created dedicated Widget Specification Page"
  ],

  "layout": {
    "top_section": {
      "components": [
        "Global KPI Header",
        "Asset Table"
      ]
    },

    "main_section": {
      "left": "Generic Curve Widget + Macro Widget",
      "right_panel": {
        "order": [
          "Contextual Info Card (Accordion)",
          "Data Layers Panel",
          "Threshold Controls"
        ]
      }
    }
  },

  "asset_table": {
    "type": "standard_data_table",
    "selection_behavior": [
      "Multi-select via checkbox",
      "No removable chips or tags",
      "Selection persists in table only",
      "Acts as single source of truth"
    ],
    "actions": [
      "clear_all_assets_button"
    ],
    "clear_all_assets_button": {
      "position": "next_to_asset_type_filter",
      "behavior": [
        "Clears all selected assets",
        "Resets widgets",
        "Resets comparison mode state"
      ]
    }
  },

  "contextual_info_panel": {
    "type": "accordion",
    "default_state": "expanded",
    "interaction": {
      "trigger": "click_on_header",
      "behavior": [
        "Expand/collapse smoothly",
        "State persists during session"
      ]
    },
    "content": [
      "Selected Asset Info",
      "Performance Drift Alerts",
      "Quick KPIs",
      "Navigation shortcuts"
    ]
  },

  "right_panel": {
    "data_layers_panel": {
      "position": "below_contextual_info",
      "features": [
        "Toggle Voltage",
        "Toggle Current",
        "Toggle Position",
        "Toggle Health Indicator",
        "Toggle RMS",
        "Toggle Reconstruction Error"
      ],
      "actions": [
        "clear_all_data_layers_button"
      ],
      "clear_all_data_layers_button": {
        "behavior": [
          "Resets all toggles",
          "Updates widget instantly"
        ]
      }
    },

    "threshold_controls": {
      "elements": [
        "Show Thresholds Switch",
        "Threshold Visibility Toggle"
      ],
      "behavior": [
        "Applies to all active curves",
        "Disabled if not supported by asset type"
      ]
    }
  },

  "generic_curve_widget": {
    "top_right_actions": [
      "Download Button",
      "Threshold Settings Button",
      "Widget Settings (Gear)"
    ],

    "threshold_settings": {
      "position": "next_to_download_button",
      "features": [
        "Edit upper threshold",
        "Edit lower threshold",
        "Apply per asset type",
        "Save as default configuration",
        "Reset to system default"
      ],
      "behavior": [
        "Only enabled for supported assets (e.g. signals)",
        "Updates graph in real-time"
      ]
    }
  },

  "global_settings_button": {
    "icon": "gear",
    "location": "top_right_page",
    "features": [
      "Default comparison mode",
      "Default data layers",
      "Threshold behavior configuration",
      "Graph rendering preferences",
      "Performance mode (optimize for large datasets)",
      "Save user preferences",
      "Reset all preferences"
    ],
    "behavior": [
      "Applies globally across session",
      "Persisted per user"
    ]
  },

  "comparison_system": {
    "description": "Dual-mode system for deep diagnostics and fleet comparison",

    "modes": {
      "single_asset_mode": {
        "goal": "Deep diagnostic of one asset",
        "features": [
          "Date range selection",
          "Multi-movement overlay",
          "High-resolution comparison",
          "Full data layer flexibility"
        ],
        "rules": [
          "Only one asset active",
          "Other assets greyed out",
          "Multiple movements allowed",
          "All data layers available"
        ],
        "interaction": [
          "User selects asset → UI locks to single context",
          "Movement list becomes multi-select",
          "Graph updates dynamically"
        ]
      },

      "multi_asset_mode": {
        "goal": "Fleet-level comparison",
        "features": [
          "Compare multiple assets simultaneously",
          "One movement per asset",
          "Common unit enforcement",
          "Contextual dropdown per asset"
        ],
        "rules": [
          "One movement per asset",
          "All assets must share same metric",
          "Only same asset types allowed",
          "Prevent visual clutter"
        ],
        "interaction": [
          "Movement selector appears per asset row",
          "Invalid options are greyed out",
          "System enforces consistent data layer"
        ]
      }
    },

    "ux_guidance": [
      "System guides user with greying out",
      "Prevent invalid states instead of showing errors",
      "Auto-adjust UI when switching modes"
    ]
  },

  "macro_statistics_widget": {
    "purpose": "Primary tool for fleet comparison",

    "positioning": "secondary but critical",

    "features": [
      "Time-based evolution curves",
      "Compare multiple assets",
      "Display health indicator trends",
      "Display movement duration evolution",
      "Detect performance drift"
    ],

    "behavior": [
      "Preferred for multi-asset analysis",
      "Handles long-term data",
      "Connected to time explorer"
    ]
  },

  "widget_specification_page": {
    "page_name": "Assets Analytics - Widget Specifications",
    "goal": "Define and document all widget behaviors, configurations, and supported data structures",

    "sections": [
      {
        "name": "Generic Curve Widget Spec",
        "content": [
          "Supported data types",
          "Rendering rules",
          "Threshold behavior",
          "Interaction model",
          "Performance constraints"
        ]
      },
      {
        "name": "Macro Statistics Widget Spec",
        "content": [
          "Time-series structure",
          "Aggregation logic",
          "Metrics definitions",
          "Comparison rules"
        ]
      },
      {
        "name": "Data Layer System",
        "content": [
          "Layer compatibility rules",
          "Toggle logic",
          "State management"
        ]
      },
      {
        "name": "Comparison Engine",
        "content": [
          "Mode switching logic",
          "Constraint enforcement",
          "UI adaptation rules"
        ]
      },
      {
        "name": "Threshold System",
        "content": [
          "Static vs editable thresholds",
          "Asset-specific behavior",
          "Persistence rules"
        ]
      }
    ]
  },

  "ux_improvements": [
    "Reduce cognitive load by simplifying selection",
    "Move complexity to contextual panels",
    "Provide clear entry points for advanced features",
    "Ensure consistency across all widgets",
    "Enable progressive discovery of features"
  ]
}

/**
 * Asset Analytics Page — DMS Platform  v2.0
 * ==========================================
 * Full redesign per V2 spec:
 *   • Unified blue checkboxes in asset table
 *   • Collapsible contextual info card (accordion)
 *   • Data layers + threshold controls moved to right panel
 *   • Clear All buttons for assets & data layers
 *   • Threshold Settings popover in Generic Curve Widget header
 *   • Global Settings modal (fully functional)
 *   • Improved comparison engine (Single vs Multi-Asset modes)
 *   • Design tokens updated from dark-blue / dark-graphite / light JSON specs
 *
 * Three-theme support: Dark Blue · Dark Graphite · Light
 */
import React, { useState, useMemo, useCallback, useRef, useEffect } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, ReferenceLine, Brush, AreaChart, Area,
  BarChart, Bar,
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import {
  Activity, TrendingDown,
  Eye, EyeOff, Download, ZoomIn, ZoomOut, RotateCcw, Layers,
  X, Info, Check, Search, Settings, RefreshCw, Filter,
  ChevronDown, ChevronLeft, ChevronRight, ChevronUp,
  Plus, Minus, MapPin, Table2, BarChart2,
  Map, Bell, FileDown,
  ArrowUpDown, ArrowUp, ArrowDown, MoreVertical,
  SlidersHorizontal, AlertTriangle, Save, RotateCw, Calendar,
} from 'lucide-react';
import { useTheme, ThemeMode } from '../ThemeProvider';

// ── Types ──────────────────────────────────────────────────────────────────────
type DataType = 'voltage' | 'current' | 'position' | 'health' | 'rms' | 'reconstruction';
type AssetType = 'All' | 'PM' | 'SIG' | 'TC';
type ComparisonMode = 'single' | 'multi';
type AlarmSeverity = 'critical' | 'major' | 'minor' | 'ok';
type StatusLevel = 'OK' | 'Warning' | 'Critical';
type ActiveView = 'table' | 'map' | 'analytics' | 'macro';

interface Asset {
  id: string; name: string; type: AssetType; zone: string;
  status: AlarmSeverity; activeAlarms: number; color: string;
  lastMovement: string; health: number; rNumber: string;
  ip: string; lastActivity: string; x: number; y: number;
}
interface Movement {
  id: string; assetId: string; label: string; date: string;
  duration: string; distance: number;
}
interface CurveLayer {
  id: string; assetId: string; dataType: DataType; label: string;
  color: string; visible: boolean; unit: string;
  hasThreshold: boolean; threshold?: number;
}
interface ThresholdConfig { upper: number; lower: number; enabled: boolean; }
interface UserPrefs {
  defaultComparisonMode: ComparisonMode;
  defaultDataLayers: DataType[];
  showThresholdsByDefault: boolean;
  graphDotMode: boolean;
  antialiasing: boolean;
  performanceMode: boolean;
  autoRefreshInterval: number;
}

// ── Mock Data ──────────────────────────────────────────────────────────────────
const MOCK_ASSETS: Asset[] = [
  { id: 'RBC_01', name: 'RBC-01', type: 'PM',  zone: 'Zone A', status: 'major',    activeAlarms: 3, color: '#2850F0', lastMovement: 'M-2024-001', health: 82,  rNumber: 'R-10293', ip: '192.168.1.10', lastActivity: '2 min ago',  x: 200, y: 150 },
  { id: 'RBC_02', name: 'RBC-02', type: 'PM',  zone: 'Zone A', status: 'ok',       activeAlarms: 0, color: '#00C48C', lastMovement: 'M-2024-002', health: 96,  rNumber: 'R-10294', ip: '192.168.1.11', lastActivity: '5 min ago',  x: 450, y: 180 },
  { id: 'RBC_03', name: 'RBC-03', type: 'PM',  zone: 'Zone B', status: 'critical', activeAlarms: 5, color: '#FF4D4D', lastMovement: 'M-2024-003', health: 61,  rNumber: 'R-10295', ip: '192.168.1.12', lastActivity: 'Now',        x: 700, y: 120 },
  { id: 'NTG_01', name: 'NTG-01', type: 'SIG', zone: 'Zone B', status: 'minor',    activeAlarms: 1, color: '#9C27B0', lastMovement: 'M-2024-004', health: 88,  rNumber: 'R-20391', ip: '192.168.1.20', lastActivity: '10 min ago', x: 300, y: 300 },
  { id: 'NTG_02', name: 'NTG-02', type: 'SIG', zone: 'Zone C', status: 'ok',       activeAlarms: 0, color: '#FFA000', lastMovement: 'M-2024-005', health: 94,  rNumber: 'R-20392', ip: '192.168.1.21', lastActivity: '1 h ago',    x: 600, y: 280 },
  { id: 'GEST_01',name: 'GEST-01',type: 'TC',  zone: 'Zone C', status: 'ok',       activeAlarms: 0, color: '#00BCD4', lastMovement: 'M-2024-006', health: 91,  rNumber: 'R-30485', ip: '192.168.1.30', lastActivity: '30 min ago', x: 150, y: 250 },
  { id: 'GEST_02',name: 'GEST-02',type: 'TC',  zone: 'Zone A', status: 'major',    activeAlarms: 2, color: '#E91E63', lastMovement: 'M-2024-007', health: 73,  rNumber: 'R-30486', ip: '192.168.1.31', lastActivity: '45 min ago', x: 820, y: 200 },
  { id: 'PM_04',  name: 'PM-04',  type: 'PM',  zone: 'Zone D', status: 'ok',       activeAlarms: 0, color: '#4CAF50', lastMovement: 'M-2024-008', health: 99,  rNumber: 'R-40112', ip: '192.168.1.40', lastActivity: '1 h ago',    x: 500, y: 350 },
  { id: 'PM_05',  name: 'PM-05',  type: 'PM',  zone: 'Zone D', status: 'minor',    activeAlarms: 1, color: '#FF8C00', lastMovement: 'M-2024-009', health: 79,  rNumber: 'R-40113', ip: '192.168.1.41', lastActivity: '3 h ago',    x: 650, y: 380 },
  { id: 'TC_03',  name: 'TC-03',  type: 'TC',  zone: 'Zone B', status: 'ok',       activeAlarms: 0, color: '#607D8B', lastMovement: 'M-2024-010', health: 95,  rNumber: 'R-50221', ip: '192.168.1.50', lastActivity: '20 min ago', x: 350, y: 200 },
];

const MOCK_MOVEMENTS: Movement[] = [
  { id: 'M-2024-001', assetId: 'RBC_01', label: 'M-2024-001', date: '2024-03-15', duration: '2h 34m', distance: 142 },
  { id: 'M-2024-007', assetId: 'RBC_01', label: 'M-2024-007', date: '2024-03-12', duration: '1h 58m', distance: 98  },
  { id: 'M-2024-012', assetId: 'RBC_01', label: 'M-2024-012', date: '2024-03-10', duration: '3h 12m', distance: 201 },
  { id: 'M-2024-002', assetId: 'RBC_02', label: 'M-2024-002', date: '2024-03-15', duration: '2h 12m', distance: 118 },
  { id: 'M-2024-008', assetId: 'RBC_02', label: 'M-2024-008', date: '2024-03-13', duration: '1h 22m', distance: 92  },
  { id: 'M-2024-003', assetId: 'RBC_03', label: 'M-2024-003', date: '2024-03-14', duration: '1h 45m', distance: 87  },
  { id: 'M-2024-009', assetId: 'RBC_03', label: 'M-2024-009', date: '2024-03-11', duration: '2h 08m', distance: 113 },
  { id: 'M-2024-004', assetId: 'NTG_01', label: 'M-2024-004', date: '2024-03-15', duration: '4h 02m', distance: 310 },
  { id: 'M-2024-005', assetId: 'NTG_02', label: 'M-2024-005', date: '2024-03-13', duration: '1h 30m', distance: 75  },
  { id: 'M-2024-006', assetId: 'GEST_01',label: 'M-2024-006', date: '2024-03-14', duration: '0h 45m', distance: 34  },
];

const DATA_TYPE_CONFIG: Record<DataType, { label: string; unit: string; color: string; range: [number,number]; hasThreshold: boolean; threshold?: number }> = {
  voltage:        { label: 'Voltage',              unit: 'V',  color: '#00C48C', range: [580, 820], hasThreshold: true,  threshold: 750 },
  current:        { label: 'Current',              unit: 'A',  color: '#FFA000', range: [0, 250],   hasThreshold: true,  threshold: 180 },
  position:       { label: 'Position',             unit: 'mm', color: '#2850F0', range: [0, 100],   hasThreshold: false },
  health:         { label: 'Health Indicator',     unit: '%',  color: '#78c86e', range: [0, 100],   hasThreshold: true,  threshold: 70  },
  rms:            { label: 'RMS Vibration',        unit: 'g',  color: '#9C27B0', range: [-5, 15],   hasThreshold: true,  threshold: 10  },
  reconstruction: { label: 'Reconstruction Error', unit: 'σ',  color: '#FF4D4D', range: [0, 5],     hasThreshold: true,  threshold: 3   },
};

const MACRO_TREND_DATA = [
  { date: 'Mar 01', RBC_01: 98, RBC_03: 70, NTG_01: 95, duration: 4.2, drift: 0.1 },
  { date: 'Mar 05', RBC_01: 97, RBC_03: 68, NTG_01: 94, duration: 4.3, drift: 0.2 },
  { date: 'Mar 10', RBC_01: 95, RBC_03: 65, NTG_01: 92, duration: 4.5, drift: 0.4 },
  { date: 'Mar 15', RBC_01: 92, RBC_03: 62, NTG_01: 90, duration: 4.8, drift: 0.8 },
  { date: 'Mar 20', RBC_01: 88, RBC_03: 58, NTG_01: 88, duration: 5.2, drift: 1.5 },
  { date: 'Mar 25', RBC_01: 85, RBC_03: 55, NTG_01: 85, duration: 5.5, drift: 2.1 },
  { date: 'Mar 30', RBC_01: 82, RBC_03: 52, NTG_01: 82, duration: 5.8, drift: 2.8 },
];

const generateData = (assetId: string, dataType: DataType, points = 120) => {
  const cfg = DATA_TYPE_CONFIG[dataType];
  const [min, max] = cfg.range;
  const range = max - min;
  const seed = assetId.charCodeAt(0) + assetId.charCodeAt(assetId.length - 1);
  return Array.from({ length: points }, (_, i) => {
    const baseVal = min + range * 0.5;
    const noise = ((Math.sin(i * 0.3 + seed) * 0.4 + Math.cos(i * 0.17 + seed * 0.5) * 0.3) * range * 0.15);
    const trend = dataType === 'health' || dataType === 'reconstruction'
      ? (assetId === 'RBC_03' ? -range * 0.2 * (i / points) : 0) : 0;
    const spike = (i === 40 && assetId === 'RBC_01') ? range * 0.18 : 0;
    const val = Math.max(min, Math.min(max, baseVal + noise + trend + spike));
    return {
      time: `${String(Math.floor(i / 5)).padStart(2, '0')}:${String((i % 5) * 12).padStart(2, '0')}`,
      value: parseFloat(val.toFixed(2)),
    };
  });
};

// ── Design Token Hook — updated from dark-blue / dark-graphite / light JSON specs ──
const useAnalyticsTheme = () => {
  const { theme } = useTheme();

  if (theme === 'dark-graphite') {
    return {
      theme, isDark: true,
      // Background
      panelBg:      '#161B22',
      pageBg:       '#0F1114',
      surface:      '#21262D',
      surfaceHover: '#21262D',
      surfacePressed:'#30363D',
      // Text
      text:         '#E6EDF3',
      textSubtle:   '#8B949E',
      textDisabled: '#6E7681',
      // Border
      border:       '#21262D',
      borderSubtle: '#30363D',
      borderStrong: '#8B949E',
      // Accent / Primary
      accent:       '#58A6FF',
      accentHover:  '#4A92E0',
      accentLight:  '#1F2937',
      // Chart
      gridLine:     '#21262D',
      tooltipBg:    '#161B22',
      // Elevation - card
      cardBg:       '#161B22',
      cardBorder:   '#21262D',
      cardShadow:   '0 2px 8px 0 rgba(0,0,0,0.4)',
      // Elevation - modal
      modalBg:      '#161B22',
      modalBorder:  '#21262D',
      modalShadow:  '0 16px 48px 0 rgba(0,0,0,0.7)',
      modalOverlay: 'rgba(0,0,0,0.7)',
      // Table
      tableHeaderBg: '#161B22',
      tableRowBg:    '#0F1114',
      tableRowAltBg: '#161B22',
      tableRowHover: '#21262D',
      tableBorder:   '#21262D',
      // Navigation
      navItemActive: 'rgba(88,166,255,0.15)',
      navActiveBorder:'#58A6FF',
      // Recharts safe (solid hex only)
      borderResolved:     '#21262D',
      surfaceResolved:    '#161B22',
      textSubtleResolved: '#8B949E',
      tooltipBgResolved:  '#161B22',
      panelBgResolved:    '#161B22',
    };
  }

  if (theme === 'light') {
    return {
      theme, isDark: false,
      panelBg:      '#FFFFFF',
      pageBg:       '#FFFFFF',
      surface:      '#F6F8FA',
      surfaceHover: '#EAEEF2',
      surfacePressed:'#E5E8EB',
      text:         '#24292F',
      textSubtle:   '#57606A',
      textDisabled: '#8B949E',
      border:       '#D0D7DE',
      borderSubtle: '#E5E8EB',
      borderStrong: '#8B949E',
      accent:       '#58A6FF',
      accentHover:  '#4A92E0',
      accentLight:  '#E3F2FD',
      gridLine:     '#E5E8EB',
      tooltipBg:    '#FFFFFF',
      cardBg:       '#FFFFFF',
      cardBorder:   '#E5E8EB',
      cardShadow:   '0 2px 8px 0 #E5E8EB',
      modalBg:      '#FFFFFF',
      modalBorder:  '#D0D7DE',
      modalShadow:  '0 16px 48px 0 #B3BAC5',
      modalOverlay: 'rgba(36,41,47,0.5)',
      tableHeaderBg: '#F6F8FA',
      tableRowBg:    '#FFFFFF',
      tableRowAltBg: '#FAFBFC',
      tableRowHover: '#F6F8FA',
      tableBorder:   '#E5E8EB',
      navItemActive: '#E3F2FD',
      navActiveBorder:'#58A6FF',
      borderResolved:     '#D0D7DE',
      surfaceResolved:    '#F6F8FA',
      textSubtleResolved: '#57606A',
      tooltipBgResolved:  '#FFFFFF',
      panelBgResolved:    '#FFFFFF',
    };
  }

  // dark-blue (default)
  return {
    theme, isDark: true,
    panelBg:      '#1e3246',
    pageBg:       '#142846',
    surface:      'rgba(255,255,255,0.05)',
    surfaceHover: '#263d5a',
    surfacePressed:'#2d4668',
    text:         '#e6e6f0',
    textSubtle:   '#94A3B8',
    textDisabled: '#6B7280',
    border:       '#263d5a',
    borderSubtle: 'rgba(255,255,255,0.06)',
    borderStrong: '#4a6080',
    accent:       '#2850F0',
    accentHover:  '#1F3FCC',
    accentLight:  'rgba(40,80,240,0.15)',
    gridLine:     '#2d3f51',
    tooltipBg:    '#1e3246',
    cardBg:       '#1e3246',
    cardBorder:   '#263d5a',
    cardShadow:   '0 2px 8px 0 rgba(0,0,0,0.4)',
    modalBg:      '#1e3246',
    modalBorder:  '#263d5a',
    modalShadow:  '0 16px 48px 0 rgba(0,0,0,0.7)',
    modalOverlay: 'rgba(20,40,70,0.8)',
    tableHeaderBg: '#1e3246',
    tableRowBg:    '#142846',
    tableRowAltBg: '#1e3246',
    tableRowHover: '#263d5a',
    tableBorder:   '#263d5a',
    navItemActive: 'rgba(40,80,240,0.2)',
    navActiveBorder:'#2850F0',
    borderResolved:     '#263d5a',
    surfaceResolved:    '#1e3246',
    textSubtleResolved: '#94A3B8',
    tooltipBgResolved:  '#1e3246',
    panelBgResolved:    '#1e3246',
  };
};

// ── Severity Badge ─────────────────────────────────────────────────────────────
const SeverityBadge: React.FC<{ severity: AlarmSeverity | StatusLevel; count?: number; small?: boolean }> = ({ severity, count, small }) => {
  const normalized = typeof severity === 'string'
    ? (severity.toLowerCase() === 'warning' ? 'major'
       : severity.toLowerCase() === 'ok' ? 'ok'
       : severity.toLowerCase()) as AlarmSeverity
    : severity;
  const colorMap: Record<string,string> = {
    critical: '#DC3223', major: '#FB8C00', minor: '#2850F0', ok: '#00824C', warning: '#FB8C00',
  };
  const labelMap: Record<string,string> = {
    critical: 'Critical', major: 'Major', minor: 'Minor', ok: 'OK', warning: 'Warning',
  };
  const color = colorMap[normalized] ?? '#94A3B8';
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 3,
      padding: small ? '1px 6px' : '2px 8px',
      borderRadius: 4, fontSize: small ? 9 : 10, fontWeight: 700,
      background: `${color}22`, color, border: `1px solid ${color}55`,
      letterSpacing: '0.04em', textTransform: 'uppercase',
    }}>
      {count !== undefined && count > 0 ? `${count} ` : ''}{labelMap[normalized] ?? normalized}
    </span>
  );
};

// ── Icon button helper ─────────────────────────────────────────────────────────
const IconBtn: React.FC<{ onClick?: () => void; title?: string; active?: boolean; children: React.ReactNode; tc: ReturnType<typeof useAnalyticsTheme> }> = ({ onClick, title, active, children, tc }) => (
  <button
    onClick={onClick}
    title={title}
    style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      width: 30, height: 30, borderRadius: 6, cursor: 'pointer',
      background: active ? `${tc.accent}22` : tc.surface,
      border: `1px solid ${active ? tc.accent : tc.border}`,
      color: active ? tc.accent : tc.textSubtle,
      transition: 'all 0.15s',
    }}
  >
    {children}
  </button>
);

// ── Toggle Switch ──────────────────────────────────────────────────────────────
const ToggleSwitch: React.FC<{ checked: boolean; onChange: () => void; tc: ReturnType<typeof useAnalyticsTheme> }> = ({ checked, onChange, tc }) => (
  <button
    onClick={onChange}
    style={{
      width: 34, height: 18, borderRadius: 9, position: 'relative',
      background: checked ? tc.accent : tc.border,
      border: 'none', cursor: 'pointer', transition: 'background 0.2s', flexShrink: 0,
    }}
  >
    <span style={{
      position: 'absolute', top: 2, left: checked ? 16 : 2,
      width: 14, height: 14, borderRadius: '50%', background: '#fff',
      transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
    }} />
  </button>
);

// ══════════════════════════════════════════════════════════════════════════════
// THRESHOLD SETTINGS POPOVER
// ══════════════════════════════════════════════════════════════════════════════
const ThresholdSettingsPopover: React.FC<{
  layers: CurveLayer[];
  thresholds: Record<string, ThresholdConfig>;
  onUpdateThreshold: (layerId: string, cfg: ThresholdConfig) => void;
  tc: ReturnType<typeof useAnalyticsTheme>;
}> = ({ layers, thresholds, onUpdateThreshold, tc }) => {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const eligibleLayers = layers.filter(l => l.hasThreshold);

  useEffect(() => {
    const h = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => { setSaved(false); setOpen(false); }, 900);
  };

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(v => !v)}
        title="Threshold Settings"
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          width: 30, height: 30, borderRadius: 6, cursor: 'pointer',
          background: open ? `${tc.accent}22` : tc.surface,
          border: `1px solid ${open ? tc.accent : tc.border}`,
          color: open ? tc.accent : tc.textSubtle,
          transition: 'all 0.15s',
        }}
      >
        <SlidersHorizontal size={12} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -6 }}
            style={{
              position: 'absolute', right: 0, top: '100%', marginTop: 6,
              zIndex: 300, width: 280,
              background: tc.modalBg, border: `1px solid ${tc.modalBorder}`,
              borderRadius: 10, boxShadow: tc.modalShadow, padding: 14,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <SlidersHorizontal size={12} style={{ color: tc.accent }} />
                <span style={{ fontSize: 11, fontWeight: 700, color: tc.text }}>Threshold Settings</span>
              </div>
              <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: tc.textSubtle }}>
                <X size={13} />
              </button>
            </div>

            {eligibleLayers.length === 0 ? (
              <p style={{ fontSize: 10, color: tc.textSubtle, padding: '8px 0' }}>
                No active layers with configurable thresholds.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {eligibleLayers.map(layer => {
                  const cfg = thresholds[layer.id] ?? { upper: layer.threshold ?? 0, lower: 0, enabled: true };
                  return (
                    <div key={layer.id} style={{
                      padding: 10, borderRadius: 7,
                      background: tc.surface, border: `1px solid ${tc.border}`,
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: layer.color, flexShrink: 0 }} />
                        <span style={{ fontSize: 10, fontWeight: 700, color: tc.text, flex: 1 }}>{layer.label}</span>
                        <ToggleSwitch
                          checked={cfg.enabled}
                          onChange={() => onUpdateThreshold(layer.id, { ...cfg, enabled: !cfg.enabled })}
                          tc={tc}
                        />
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                        <div>
                          <label style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: tc.textSubtle, display: 'block', marginBottom: 3 }}>Upper</label>
                          <input
                            type="number"
                            value={cfg.upper}
                            onChange={e => onUpdateThreshold(layer.id, { ...cfg, upper: +e.target.value })}
                            style={{
                              width: '100%', padding: '4px 6px', borderRadius: 4, fontSize: 11,
                              background: tc.panelBg, border: `1px solid ${tc.border}`,
                              color: tc.text, outline: 'none', boxSizing: 'border-box',
                            }}
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: tc.textSubtle, display: 'block', marginBottom: 3 }}>Lower</label>
                          <input
                            type="number"
                            value={cfg.lower}
                            onChange={e => onUpdateThreshold(layer.id, { ...cfg, lower: +e.target.value })}
                            style={{
                              width: '100%', padding: '4px 6px', borderRadius: 4, fontSize: 11,
                              background: tc.panelBg, border: `1px solid ${tc.border}`,
                              color: tc.text, outline: 'none', boxSizing: 'border-box',
                            }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
              <button
                onClick={() => {
                  eligibleLayers.forEach(l => onUpdateThreshold(l.id, {
                    upper: l.threshold ?? 0, lower: 0, enabled: true
                  }));
                }}
                style={{
                  flex: 1, padding: '6px 0', borderRadius: 6, fontSize: 10, fontWeight: 600,
                  cursor: 'pointer', background: tc.surface, border: `1px solid ${tc.border}`,
                  color: tc.textSubtle,
                }}
              >
                Reset Default
              </button>
              <button
                onClick={handleSave}
                style={{
                  flex: 1, padding: '6px 0', borderRadius: 6, fontSize: 10, fontWeight: 600,
                  cursor: 'pointer', background: saved ? '#00824C' : tc.accent,
                  border: `1px solid ${saved ? '#00824C' : tc.accent}`, color: '#fff',
                  transition: 'background 0.3s',
                }}
              >
                {saved ? '✓ Saved' : 'Apply'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// GLOBAL SETTINGS MODAL
// ══════════════════════════════════════════════════════════════════════════════
const GlobalSettingsModal: React.FC<{
  open: boolean;
  onClose: () => void;
  prefs: UserPrefs;
  onSave: (p: UserPrefs) => void;
  tc: ReturnType<typeof useAnalyticsTheme>;
}> = ({ open, onClose, prefs, onSave, tc }) => {
  const [local, setLocal] = useState<UserPrefs>(prefs);
  const [saved, setSaved] = useState(false);

  useEffect(() => { if (open) { setLocal(prefs); setSaved(false); } }, [open]);

  const handleSave = () => {
    onSave(local);
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); }, 900);
  };

  const handleReset = () => {
    const defaults: UserPrefs = {
      defaultComparisonMode: 'multi',
      defaultDataLayers: ['voltage', 'current'],
      showThresholdsByDefault: true,
      graphDotMode: false,
      antialiasing: true,
      performanceMode: false,
      autoRefreshInterval: 30,
    };
    setLocal(defaults);
  };

  if (!open) return null;

  const SectionTitle = ({ children }: { children: React.ReactNode }) => (
    <p style={{
      fontSize: 9, fontWeight: 700, textTransform: 'uppercase',
      letterSpacing: '0.08em', color: tc.textSubtle, marginBottom: 8,
    }}>{children}</p>
  );

  const Row = ({ label, desc, children }: { label: string; desc?: string; children: React.ReactNode }) => (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, padding: '9px 0', borderBottom: `1px solid ${tc.border}` }}>
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, color: tc.text }}>{label}</div>
        {desc && <div style={{ fontSize: 10, color: tc.textSubtle, marginTop: 1 }}>{desc}</div>}
      </div>
      {children}
    </div>
  );

  return (
    <div
      style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', background: tc.modalOverlay }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        style={{
          width: 480, maxHeight: '88vh', display: 'flex', flexDirection: 'column',
          background: tc.modalBg, border: `1px solid ${tc.modalBorder}`,
          borderRadius: 14, boxShadow: tc.modalShadow, overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 18px', borderBottom: `1px solid ${tc.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Settings size={15} style={{ color: tc.accent }} />
            <span style={{ fontSize: 13, fontWeight: 700, color: tc.text }}>Global Settings</span>
            <span style={{ fontSize: 9, padding: '2px 7px', borderRadius: 10, background: `${tc.accent}22`, color: tc.accent, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Session</span>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: tc.textSubtle }}>
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: 20 }}>

          {/* Comparison */}
          <div>
            <SectionTitle>Comparison Mode</SectionTitle>
            <Row label="Default Mode" desc="Applied when the page first loads">
              <div style={{ display: 'flex', gap: 4 }}>
                {(['single', 'multi'] as ComparisonMode[]).map(m => (
                  <button
                    key={m}
                    onClick={() => setLocal(p => ({ ...p, defaultComparisonMode: m }))}
                    style={{
                      padding: '4px 10px', borderRadius: 5, fontSize: 10, fontWeight: 600, cursor: 'pointer',
                      background: local.defaultComparisonMode === m ? tc.accent : tc.surface,
                      color: local.defaultComparisonMode === m ? '#fff' : tc.textSubtle,
                      border: `1px solid ${local.defaultComparisonMode === m ? tc.accent : tc.border}`,
                      transition: 'all 0.15s',
                    }}
                  >
                    {m === 'single' ? 'Single Asset' : 'Multi-Asset'}
                  </button>
                ))}
              </div>
            </Row>
          </div>

          {/* Data Layers */}
          <div>
            <SectionTitle>Default Data Layers</SectionTitle>
            <p style={{ fontSize: 10, color: tc.textSubtle, marginBottom: 8 }}>Layers automatically activated on page load</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {(Object.entries(DATA_TYPE_CONFIG) as [DataType, typeof DATA_TYPE_CONFIG[DataType]][]).map(([dt, cfg]) => {
                const active = local.defaultDataLayers.includes(dt);
                return (
                  <button
                    key={dt}
                    onClick={() => setLocal(p => ({
                      ...p,
                      defaultDataLayers: active ? p.defaultDataLayers.filter(d => d !== dt) : [...p.defaultDataLayers, dt],
                    }))}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 5, padding: '4px 10px', borderRadius: 10,
                      fontSize: 10, fontWeight: 600, cursor: 'pointer',
                      background: active ? `${cfg.color}20` : tc.surface,
                      color: active ? cfg.color : tc.textSubtle,
                      border: `1px solid ${active ? cfg.color + '60' : tc.border}`,
                    }}
                  >
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: active ? cfg.color : tc.textSubtle }} />
                    {cfg.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Thresholds */}
          <div>
            <SectionTitle>Threshold Behaviour</SectionTitle>
            <Row label="Show Thresholds by Default" desc="Display threshold lines when page loads">
              <ToggleSwitch checked={local.showThresholdsByDefault} onChange={() => setLocal(p => ({ ...p, showThresholdsByDefault: !p.showThresholdsByDefault }))} tc={tc} />
            </Row>
          </div>

          {/* Graph Rendering */}
          <div>
            <SectionTitle>Graph Rendering</SectionTitle>
            <Row label="Dot Mode" desc="Show individual data points on curves">
              <ToggleSwitch checked={local.graphDotMode} onChange={() => setLocal(p => ({ ...p, graphDotMode: !p.graphDotMode }))} tc={tc} />
            </Row>
            <Row label="Smooth Curves" desc="Anti-aliasing for curve rendering">
              <ToggleSwitch checked={local.antialiasing} onChange={() => setLocal(p => ({ ...p, antialiasing: !p.antialiasing }))} tc={tc} />
            </Row>
          </div>

          {/* Performance */}
          <div>
            <SectionTitle>Performance</SectionTitle>
            <Row label="Performance Mode" desc="Reduces animation and point density for large datasets">
              <ToggleSwitch checked={local.performanceMode} onChange={() => setLocal(p => ({ ...p, performanceMode: !p.performanceMode }))} tc={tc} />
            </Row>
            <Row label="Auto-Refresh Interval" desc="Data refresh frequency (seconds)">
              <div style={{ display: 'flex', gap: 4 }}>
                {[15, 30, 60, 300].map(s => (
                  <button
                    key={s}
                    onClick={() => setLocal(p => ({ ...p, autoRefreshInterval: s }))}
                    style={{
                      padding: '3px 8px', borderRadius: 4, fontSize: 10, fontWeight: 600, cursor: 'pointer',
                      background: local.autoRefreshInterval === s ? tc.accent : tc.surface,
                      color: local.autoRefreshInterval === s ? '#fff' : tc.textSubtle,
                      border: `1px solid ${local.autoRefreshInterval === s ? tc.accent : tc.border}`,
                    }}
                  >
                    {s < 60 ? `${s}s` : `${s / 60}m`}
                  </button>
                ))}
              </div>
            </Row>
          </div>
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', gap: 8, padding: '12px 18px', borderTop: `1px solid ${tc.border}` }}>
          <button
            onClick={handleReset}
            style={{
              display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 7, fontSize: 11, fontWeight: 600, cursor: 'pointer',
              background: tc.surface, border: `1px solid ${tc.border}`, color: tc.textSubtle,
            }}
          >
            <RotateCw size={12} /> Reset All
          </button>
          <button
            onClick={onClose}
            style={{
              flex: 1, padding: '8px 14px', borderRadius: 7, fontSize: 11, fontWeight: 600, cursor: 'pointer',
              background: tc.surface, border: `1px solid ${tc.border}`, color: tc.textSubtle,
            }}
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              padding: '8px 14px', borderRadius: 7, fontSize: 11, fontWeight: 700, cursor: 'pointer',
              background: saved ? '#00824C' : tc.accent, border: 'none', color: '#fff',
              transition: 'background 0.3s',
            }}
          >
            <Save size={12} /> {saved ? 'Saved!' : 'Save Preferences'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// WIDGET 1 — Global KPI Header
// ══════════════════════════════════════════════════════════════════════════════
const GlobalKPIHeader: React.FC<{ assets: Asset[] }> = ({ assets }) => {
  const tc = useAnalyticsTheme();
  const total = assets.length;
  const ok = assets.filter(a => a.status === 'ok').length;
  const warning = assets.filter(a => a.status === 'major' || a.status === 'minor').length;
  const critical = assets.filter(a => a.status === 'critical').length;
  const totalAlarms = assets.reduce((s, a) => s + a.activeAlarms, 0);

  const kpis = [
    { label: 'Total Assets', value: total,       desc: 'Fleet Scope',        dot: '#94A3B8' },
    { label: 'Operational',  value: ok,           desc: 'Healthy Status',     dot: '#00824C' },
    { label: 'Warning',      value: warning,      desc: 'Attention Required', dot: '#FB8C00' },
    { label: 'Critical',     value: critical,     desc: 'Immediate Action',   dot: '#DC3223' },
    { label: 'Active Alarms',value: totalAlarms,  desc: 'Unacknowledged',     dot: '#FF4D4D' },
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
      {kpis.map((kpi, i) => (
        <div key={i} style={{
          background: tc.panelBg, border: `1px solid ${tc.border}`,
          borderRadius: 10, padding: '12px 16px',
          display: 'flex', flexDirection: 'column', gap: 4,
          transition: 'box-shadow 0.2s',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: tc.textSubtle }}>
              {kpi.label}
            </span>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: kpi.dot, flexShrink: 0 }} />
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, color: i >= 2 && kpi.value > 0 ? kpi.dot : tc.text, lineHeight: 1 }}>
            {kpi.value}
          </div>
          <div style={{ fontSize: 10, color: tc.textSubtle }}>{kpi.desc}</div>
        </div>
      ))}
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// WIDGET 2 — Filter Context Bar
// ══════════════════════════════════════════════════════════════════════════════
interface FilterBarProps {
  assetType: AssetType;
  setAssetType: (t: AssetType) => void;
  timeRange: string;
  setTimeRange: (r: string) => void;
  comparisonMode: ComparisonMode;
  setComparisonMode: (m: ComparisonMode) => void;
  onExport: () => void;
  onClearAssets: () => void;
}

const FilterContextBar: React.FC<FilterBarProps> = ({
  assetType, setAssetType, timeRange, setTimeRange,
  comparisonMode, setComparisonMode, onExport, onClearAssets,
}) => {
  const tc = useAnalyticsTheme();
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [filters, setFilters] = useState({ severity: ['Critical', 'Major'], zone: 'All', healthMin: 0 });

  const pillStyle = (active: boolean): React.CSSProperties => ({
    padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 600,
    cursor: 'pointer', border: `1px solid ${active ? tc.accent : tc.border}`,
    background: active ? `${tc.accent}22` : tc.surface,
    color: active ? tc.accent : tc.textSubtle,
    transition: 'all 0.15s',
  });

  const selectStyle: React.CSSProperties = {
    background: tc.surface, border: `1px solid ${tc.border}`,
    borderRadius: 6, padding: '5px 28px 5px 10px', fontSize: 12,
    color: tc.text, outline: 'none', cursor: 'pointer',
    appearance: 'none', WebkitAppearance: 'none',
  };

  return (
    <div style={{ position: 'relative' }}>
      <div style={{
        display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12,
        background: tc.panelBg, border: `1px solid ${tc.border}`,
        borderRadius: 10, padding: '10px 14px',
      }}>
        {/* Asset Type + Clear All */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <span style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: tc.textSubtle }}>Asset Type</span>
          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center' }}>
            {(['All', 'PM', 'SIG', 'TC'] as AssetType[]).map(t => (
              <button key={t} onClick={() => setAssetType(t)} style={pillStyle(assetType === t)}>
                {t === 'All' ? 'All Types' : t === 'PM' ? 'Point Machine' : t === 'SIG' ? 'Signal' : 'Track Circuit'}
              </button>
            ))}
            <div style={{ width: 1, height: 22, background: tc.border, flexShrink: 0 }} />
            {/* Clear All Assets */}
            <button
              onClick={onClearAssets}
              title="Clear all selected assets"
              style={{
                display: 'flex', alignItems: 'center', gap: 4,
                padding: '4px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, cursor: 'pointer',
                background: 'transparent', color: tc.textSubtle,
                border: `1px solid ${tc.border}`,
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#DC322318';
                e.currentTarget.style.color = '#DC3223';
                e.currentTarget.style.borderColor = '#DC322366';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = tc.textSubtle;
                e.currentTarget.style.borderColor = tc.border;
              }}
            >
              <X size={10} /> Clear Assets
            </button>
          </div>
        </div>

        <div style={{ width: 1, height: 36, background: tc.border, flexShrink: 0 }} />

        {/* Time Range */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <span style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: tc.textSubtle }}>Time Range</span>
          <div style={{ position: 'relative' }}>
            <select value={timeRange} onChange={e => setTimeRange(e.target.value)} style={selectStyle}>
              {['Last 24h', 'Last 7d', 'Last 30d', 'Custom range'].map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
            <ChevronDown size={10} style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: tc.textSubtle }} />
          </div>
        </div>

        <div style={{ width: 1, height: 36, background: tc.border, flexShrink: 0 }} />

        {/* Comparison Mode */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <span style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: tc.textSubtle }}>Comparison Mode</span>
          <div style={{ display: 'flex', background: tc.surface, borderRadius: 8, padding: 2, border: `1px solid ${tc.border}`, gap: 2 }}>
            {(['single', 'multi'] as ComparisonMode[]).map(m => (
              <button
                key={m}
                onClick={() => setComparisonMode(m)}
                style={{
                  padding: '4px 10px', borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: 'pointer',
                  background: comparisonMode === m ? tc.accent : 'transparent',
                  color: comparisonMode === m ? '#fff' : tc.textSubtle,
                  border: 'none', transition: 'all 0.2s',
                }}
              >
                {m === 'single' ? 'Single Asset' : 'Multi-Asset'}
              </button>
            ))}
          </div>
        </div>

        <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            onClick={() => setShowAdvanced(!showAdvanced)}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '6px 12px', borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: 'pointer',
              background: showAdvanced ? `${tc.accent}22` : tc.surface,
              border: `1px solid ${showAdvanced ? tc.accent : tc.border}`,
              color: showAdvanced ? tc.accent : tc.textSubtle,
              transition: 'all 0.15s',
            }}
          >
            <Filter size={12} /> Advanced Filters
          </button>
          <button
            onClick={onExport}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '6px 12px', borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: 'pointer',
              background: tc.accent, border: `1px solid ${tc.accent}`,
              color: '#fff', transition: 'all 0.15s',
            }}
          >
            <FileDown size={12} /> Export
          </button>
        </div>
      </div>

      {/* Advanced Filters */}
      <AnimatePresence>
        {showAdvanced && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            style={{
              position: 'absolute', top: 'calc(100% + 6px)', right: 0, zIndex: 200,
              width: 320, background: tc.panelBg, border: `1px solid ${tc.border}`,
              borderRadius: 10, boxShadow: '0 8px 32px rgba(0,0,0,0.24)', padding: 20,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: tc.text, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Advanced Filters</span>
              <button onClick={() => setShowAdvanced(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: tc.textSubtle }}>
                <X size={14} />
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div>
                <label style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: tc.textSubtle, display: 'block', marginBottom: 6 }}>Severity Levels</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {['Critical', 'Major', 'Minor', 'OK'].map(level => (
                    <button
                      key={level}
                      onClick={() => setFilters(prev => ({
                        ...prev,
                        severity: prev.severity.includes(level)
                          ? prev.severity.filter(l => l !== level)
                          : [...prev.severity, level]
                      }))}
                      style={{ ...pillStyle(filters.severity.includes(level)), fontSize: 10 }}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: tc.textSubtle, display: 'block', marginBottom: 6 }}>Zone / Location</label>
                <div style={{ position: 'relative' }}>
                  <select
                    value={filters.zone}
                    onChange={e => setFilters(prev => ({ ...prev, zone: e.target.value }))}
                    style={{ ...selectStyle, width: '100%' }}
                  >
                    {['All', 'Zone A', 'Zone B', 'Zone C', 'Zone D'].map(z => (
                      <option key={z} value={z}>{z}</option>
                    ))}
                  </select>
                  <ChevronDown size={10} style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: tc.textSubtle }} />
                </div>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <label style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: tc.textSubtle }}>Min Health</label>
                  <span style={{ fontSize: 10, fontWeight: 700, color: tc.accent }}>{filters.healthMin}%</span>
                </div>
                <input
                  type="range" min={0} max={100} value={filters.healthMin}
                  onChange={e => setFilters(prev => ({ ...prev, healthMin: +e.target.value }))}
                  style={{ width: '100%', accentColor: tc.accent }}
                />
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => setFilters({ severity: ['Critical', 'Major'], zone: 'All', healthMin: 0 })}
                  style={{ flex: 1, padding: '7px 0', borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: 'pointer', background: tc.surface, border: `1px solid ${tc.border}`, color: tc.textSubtle }}
                >
                  Reset
                </button>
                <button
                  onClick={() => setShowAdvanced(false)}
                  style={{ flex: 1, padding: '7px 0', borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: 'pointer', background: tc.accent, border: `1px solid ${tc.accent}`, color: '#fff' }}
                >
                  Apply
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// WIDGET 3 — Asset Map View (Schematic)
// ══════════════════════════════════════════════════════════════════════════════
const AssetMapView: React.FC<{
  assets: Asset[];
  selectedAssets: string[];
  onToggleAsset: (id: string) => void;
}> = ({ assets, selectedAssets, onToggleAsset }) => {
  const tc = useAnalyticsTheme();
  const [zoom, setZoom] = useState(1);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const statusColor = (a: Asset) =>
    a.status === 'critical' ? '#FF4D4D' :
    a.status === 'major' ? '#FFA000' :
    a.status === 'minor' ? '#2850F0' : '#00C48C';

  return (
    <div style={{
      height: 460, background: tc.panelBg, border: `1px solid ${tc.border}`,
      borderRadius: 12, position: 'relative', overflow: 'hidden',
    }}>
      <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: tc.isDark ? 0.08 : 0.12 }}>
        <defs>
          <pattern id="aa-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke={tc.isDark ? '#fff' : '#000'} strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#aa-grid)" />
        <path d="M 50 150 L 900 150" stroke={tc.isDark ? '#fff' : '#555'} strokeWidth="2" strokeDasharray="10 5" opacity="0.3" />
        <path d="M 50 280 L 900 280" stroke={tc.isDark ? '#fff' : '#555'} strokeWidth="2" strokeDasharray="10 5" opacity="0.3" />
        <path d="M 300 150 L 400 280" stroke={tc.isDark ? '#fff' : '#555'} strokeWidth="1.5" strokeDasharray="5 5" opacity="0.2" />
        <path d="M 600 280 L 700 150" stroke={tc.isDark ? '#fff' : '#555'} strokeWidth="1.5" strokeDasharray="5 5" opacity="0.2" />
        <text x="60" y="130" fontSize="9" fill={tc.isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.35)'} fontWeight="700">ZONE A</text>
        <text x="60" y="260" fontSize="9" fill={tc.isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.35)'} fontWeight="700">ZONE C</text>
        <text x="700" y="100" fontSize="9" fill={tc.isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.35)'} fontWeight="700">ZONE B</text>
        <text x="450" y="380" fontSize="9" fill={tc.isDark ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.35)'} fontWeight="700">ZONE D</text>
      </svg>

      <div style={{ position: 'absolute', inset: 0, transform: `scale(${zoom})`, transformOrigin: 'center center' }}>
        {assets.map(asset => {
          const isSelected = selectedAssets.includes(asset.id);
          const isHovered = hoveredId === asset.id;
          const color = statusColor(asset);
          return (
            <div
              key={asset.id}
              style={{
                position: 'absolute',
                left: `${(asset.x / 950) * 100}%`, top: `${(asset.y / 460) * 100}%`,
                transform: 'translate(-50%, -50%)',
                cursor: 'pointer', zIndex: isSelected || isHovered ? 20 : 10,
              }}
              onClick={() => onToggleAsset(asset.id)}
              onMouseEnter={() => setHoveredId(asset.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {asset.status === 'critical' && (
                <div style={{ position: 'absolute', inset: -6, borderRadius: '50%', background: '#FF4D4D', opacity: 0.25, animation: 'ping 1.5s cubic-bezier(0,0,0.2,1) infinite' }} />
              )}
              {isSelected && (
                <div style={{ position: 'absolute', inset: -6, borderRadius: '50%', border: `2px solid ${tc.accent}`, boxShadow: `0 0 8px ${tc.accent}80` }} />
              )}
              <div style={{
                width: isSelected ? 14 : 11, height: isSelected ? 14 : 11,
                borderRadius: '50%', background: color,
                border: `2px solid ${tc.panelBg}`, boxShadow: `0 2px 6px ${color}60`,
                transition: 'all 0.2s', transform: isHovered ? 'scale(1.3)' : 'scale(1)',
              }} />
              {isHovered && (
                <div style={{
                  position: 'absolute', bottom: 'calc(100% + 8px)', left: '50%',
                  transform: 'translateX(-50%)',
                  background: tc.tooltipBg, border: `1px solid ${tc.border}`,
                  borderRadius: 8, padding: '8px 12px',
                  boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
                  whiteSpace: 'nowrap', zIndex: 100, minWidth: 130,
                }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: tc.text, marginBottom: 3 }}>{asset.name}</div>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <SeverityBadge severity={asset.status} small />
                    {asset.activeAlarms > 0 && <span style={{ fontSize: 9, color: '#DC3223', fontWeight: 700 }}>{asset.activeAlarms} alarms</span>}
                  </div>
                  <div style={{ fontSize: 9, color: tc.textSubtle, marginTop: 3 }}>
                    Health: <span style={{ color: asset.health >= 80 ? '#00824C' : asset.health >= 60 ? '#FB8C00' : '#DC3223', fontWeight: 700 }}>{asset.health}%</span>
                  </div>
                </div>
              )}
              <div style={{
                position: 'absolute', top: '100%', left: '50%',
                transform: 'translateX(-50%)', marginTop: 4,
                fontSize: 8, fontWeight: 800, color: tc.textSubtle,
                textTransform: 'uppercase', letterSpacing: '0.06em', whiteSpace: 'nowrap',
              }}>
                {asset.name}
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ position: 'absolute', bottom: 16, right: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
        {[
          { icon: <Plus size={13} />, action: () => setZoom(z => Math.min(2, z + 0.25)), label: 'Zoom in' },
          { icon: <Minus size={13} />, action: () => setZoom(z => Math.max(0.5, z - 0.25)), label: 'Zoom out' },
          { icon: <RotateCcw size={13} />, action: () => setZoom(1), label: 'Reset' },
        ].map((ctrl, i) => (
          <button
            key={i} onClick={ctrl.action} title={ctrl.label}
            style={{
              width: 30, height: 30, borderRadius: 6,
              background: tc.panelBg, border: `1px solid ${tc.border}`,
              color: tc.textSubtle, cursor: 'pointer', display: 'flex',
              alignItems: 'center', justifyContent: 'center', transition: 'all 0.15s',
            }}
          >
            {ctrl.icon}
          </button>
        ))}
      </div>

      <div style={{
        position: 'absolute', top: 12, left: 12,
        background: tc.panelBg, border: `1px solid ${tc.border}`,
        borderRadius: 8, padding: '8px 12px',
        display: 'flex', flexDirection: 'column', gap: 5,
      }}>
        {[
          { color: '#00C48C', label: 'Nominal' },
          { color: '#2850F0', label: 'Minor' },
          { color: '#FFA000', label: 'Major' },
          { color: '#FF4D4D', label: 'Critical' },
        ].map(item => (
          <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: item.color }} />
            <span style={{ fontSize: 9, fontWeight: 700, color: tc.textSubtle, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.label}</span>
          </div>
        ))}
      </div>

      {selectedAssets.length > 0 && (
        <div style={{
          position: 'absolute', top: 12, right: 12,
          background: tc.accent, borderRadius: 20,
          padding: '4px 10px', fontSize: 10, fontWeight: 700, color: '#fff',
        }}>
          {selectedAssets.length} selected
        </div>
      )}
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// WIDGET 4 — Asset Table Analytics (standard data table, uniform blue checkboxes)
// ══════════════════════════════════════════════════════════════════════════════
type SortKey = keyof Asset;

const AssetTableAnalytics: React.FC<{
  assets: Asset[];
  selectedAssets: string[];
  onToggleAsset: (id: string) => void;
  onSelectAll: (ids: string[]) => void;
  comparisonMode: ComparisonMode;
  assetTypeFilter: AssetType;
  onAnalyticsClick?: (id: string) => void;
  onLocateOnMap?: (id: string) => void;
  onClearAll: () => void;
}> = ({ assets, selectedAssets, onToggleAsset, onSelectAll, comparisonMode, assetTypeFilter, onAnalyticsClick, onLocateOnMap, onClearAll }) => {
  const tc = useAnalyticsTheme();
  const [search, setSearch] = useState('');
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; dir: 'asc' | 'desc' } | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let result = assets.filter(a =>
      (assetTypeFilter === 'All' || a.type === assetTypeFilter) &&
      (a.name.toLowerCase().includes(search.toLowerCase()) ||
       a.id.toLowerCase().includes(search.toLowerCase()) ||
       a.zone.toLowerCase().includes(search.toLowerCase()))
    );
    if (sortConfig) {
      result = [...result].sort((a, b) => {
        const av = a[sortConfig.key], bv = b[sortConfig.key];
        if (av === bv) return 0;
        const cmp = av < bv ? -1 : 1;
        return sortConfig.dir === 'asc' ? cmp : -cmp;
      });
    }
    return result;
  }, [assets, assetTypeFilter, search, sortConfig]);

  const allSelected = filtered.length > 0 && filtered.every(a => selectedAssets.includes(a.id));

  const handleSort = (key: SortKey) => {
    setSortConfig(prev => prev?.key === key
      ? { key, dir: prev.dir === 'asc' ? 'desc' : 'asc' }
      : { key, dir: 'asc' });
  };

  const SortIcon = ({ k }: { k: SortKey }) => {
    if (!sortConfig || sortConfig.key !== k) return <ArrowUpDown size={9} style={{ opacity: 0.3 }} />;
    return sortConfig.dir === 'asc' ? <ArrowUp size={9} /> : <ArrowDown size={9} />;
  };

  const statusColor = (status: AlarmSeverity) =>
    status === 'critical' ? '#FF4D4D' : status === 'major' ? '#FFA000' : status === 'minor' ? '#2850F0' : '#00C48C';

  const thStyle: React.CSSProperties = {
    padding: '8px 14px', fontSize: 9, fontWeight: 700, textTransform: 'uppercase',
    letterSpacing: '0.08em', color: tc.textSubtle, cursor: 'pointer', userSelect: 'none',
    whiteSpace: 'nowrap', background: tc.tableHeaderBg,
    borderBottom: `1px solid ${tc.tableBorder}`,
  };

  // Uniform blue accent for ALL checkboxes — no per-asset colors
  const CHECKBOX_ACCENT = tc.accent;

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      background: tc.panelBg, border: `1px solid ${tc.border}`,
      borderRadius: 12, overflow: 'hidden', height: '100%',
    }}>
      {/* Table toolbar */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        gap: 12, padding: '10px 14px', borderBottom: `1px solid ${tc.border}`,
        background: tc.tableHeaderBg,
      }}>
        <div style={{ position: 'relative', flex: 1, maxWidth: 300 }}>
          <Search size={12} style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', color: tc.textSubtle }} />
          <input
            type="text"
            placeholder="Search assets by name, ID or zone…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: '100%', padding: '5px 10px 5px 28px', borderRadius: 6,
              background: tc.surface, border: `1px solid ${tc.border}`,
              color: tc.text, fontSize: 11, outline: 'none', boxSizing: 'border-box',
            }}
          />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {selectedAssets.length > 0 && (
            <>
              <span style={{ fontSize: 10, fontWeight: 600, color: tc.textSubtle }}>
                {selectedAssets.length} selected
              </span>
              <button
                onClick={onClearAll}
                style={{
                  display: 'flex', alignItems: 'center', gap: 4,
                  fontSize: 10, fontWeight: 700, color: '#DC3223',
                  background: '#DC322310', border: '1px solid #DC322330',
                  borderRadius: 5, padding: '3px 8px', cursor: 'pointer',
                }}
              >
                <X size={9} /> Clear All
              </button>
            </>
          )}
          <button
            onClick={() => onSelectAll(allSelected ? [] : filtered.map(a => a.id))}
            style={{ fontSize: 10, fontWeight: 700, color: tc.accent, background: 'none', border: 'none', cursor: 'pointer' }}
          >
            {allSelected ? 'Deselect All' : 'Select All'}
          </button>
        </div>
      </div>

      {/* Table */}
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 800 }}>
          <thead>
            <tr>
              <th style={{ ...thStyle, width: 44, paddingLeft: 14 }}>
                {/* Header checkbox — uniform blue */}
                <div
                  style={{
                    width: 15, height: 15, borderRadius: 3, cursor: 'pointer',
                    border: `1.5px solid ${allSelected ? CHECKBOX_ACCENT : tc.border}`,
                    background: allSelected ? CHECKBOX_ACCENT : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                  onClick={() => onSelectAll(allSelected ? [] : filtered.map(a => a.id))}
                >
                  {allSelected && <Check size={9} color="#fff" />}
                </div>
              </th>
              {([
                { key: 'name', label: 'Asset' },
                { key: 'type', label: 'Type' },
                { key: 'zone', label: 'Zone' },
                { key: 'rNumber', label: 'R-Number' },
                { key: 'status', label: 'Status' },
                { key: 'activeAlarms', label: 'Alarms' },
                { key: 'health', label: 'Health' },
                { key: 'lastActivity', label: 'Last Activity' },
              ] as { key: SortKey; label: string }[]).map(col => (
                <th key={col.key} style={thStyle} onClick={() => handleSort(col.key)}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {col.label} <SortIcon k={col.key} />
                  </span>
                </th>
              ))}
              <th style={{ ...thStyle, textAlign: 'right', paddingRight: 14 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((asset, rowIdx) => {
              const isSelected = selectedAssets.includes(asset.id);
              // Single mode: grey out non-selected assets when one is selected
              const isGreyed = comparisonMode === 'single' && selectedAssets.length > 0 && !isSelected;
              const rowBg = isSelected ? `${tc.accent}0a` : rowIdx % 2 === 0 ? tc.tableRowBg : tc.tableRowAltBg;

              return (
                <tr
                  key={asset.id}
                  onClick={() => onToggleAsset(asset.id)}
                  style={{
                    borderBottom: `1px solid ${tc.tableBorder}`,
                    background: rowBg,
                    opacity: isGreyed ? 0.35 : 1,
                    cursor: 'pointer',
                    transition: 'background 0.15s, opacity 0.15s',
                  }}
                  onMouseEnter={e => { if (!isSelected) (e.currentTarget as HTMLElement).style.background = tc.tableRowHover; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = rowBg; }}
                >
                  {/* Checkbox — uniform blue */}
                  <td style={{ padding: '10px 14px', width: 44 }}>
                    <div
                      style={{
                        width: 15, height: 15, borderRadius: 3,
                        border: `1.5px solid ${isSelected ? CHECKBOX_ACCENT : tc.border}`,
                        background: isSelected ? CHECKBOX_ACCENT : 'transparent',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}
                    >
                      {isSelected && <Check size={9} color="#fff" />}
                    </div>
                  </td>
                  {/* Name — color swatch still uses asset.color for the small square (not the checkbox) */}
                  <td style={{ padding: '10px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ width: 9, height: 9, borderRadius: 2, background: asset.color, flexShrink: 0 }} />
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 700, color: tc.text }}>{asset.name}</div>
                        <div style={{ fontSize: 9, color: tc.textSubtle, fontFamily: 'monospace' }}>{asset.id}</div>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '10px 14px', fontSize: 11, color: tc.textSubtle }}>
                    {asset.type === 'PM' ? 'Point Machine' : asset.type === 'SIG' ? 'Signal' : 'Track Circuit'}
                  </td>
                  <td style={{ padding: '10px 14px', fontSize: 11, color: tc.textSubtle }}>{asset.zone}</td>
                  <td style={{ padding: '10px 14px', fontSize: 10, color: tc.textSubtle, fontFamily: 'monospace' }}>{asset.rNumber}</td>
                  <td style={{ padding: '10px 14px' }}><SeverityBadge severity={asset.status} small /></td>
                  <td style={{ padding: '10px 14px' }}>
                    {asset.activeAlarms > 0 ? (
                      <span style={{
                        display: 'inline-flex', alignItems: 'center', gap: 4,
                        padding: '2px 7px', borderRadius: 10, fontSize: 10, fontWeight: 700,
                        background: '#FF4D4D22', color: '#FF4D4D', border: '1px solid #FF4D4D44',
                      }}>
                        <Bell size={9} /> {asset.activeAlarms}
                      </span>
                    ) : (
                      <span style={{ fontSize: 10, color: tc.border }}>—</span>
                    )}
                  </td>
                  <td style={{ padding: '10px 14px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div style={{ flex: 1, height: 5, background: tc.surface, borderRadius: 3, overflow: 'hidden', minWidth: 60 }}>
                        <div style={{
                          height: '100%', borderRadius: 3, transition: 'width 0.5s',
                          background: asset.health >= 80 ? '#00C48C' : asset.health >= 60 ? '#FFA000' : '#FF4D4D',
                          width: `${asset.health}%`,
                        }} />
                      </div>
                      <span style={{ fontSize: 10, fontWeight: 700, color: asset.health >= 80 ? '#00C48C' : asset.health >= 60 ? '#FFA000' : '#FF4D4D', minWidth: 32 }}>
                        {asset.health}%
                      </span>
                    </div>
                  </td>
                  <td style={{ padding: '10px 14px', fontSize: 11, color: tc.textSubtle }}>{asset.lastActivity}</td>
                  <td style={{ padding: '10px 14px', textAlign: 'right', position: 'relative' }}>
                    <button
                      onClick={e => { e.stopPropagation(); setOpenMenuId(openMenuId === asset.id ? null : asset.id); }}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: tc.textSubtle, display: 'flex', padding: 4 }}
                    >
                      <MoreVertical size={14} />
                    </button>
                    <AnimatePresence>
                      {openMenuId === asset.id && (
                        <>
                          <div style={{ position: 'fixed', inset: 0, zIndex: 80 }} onClick={e => { e.stopPropagation(); setOpenMenuId(null); }} />
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: -6 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: -6 }}
                            onClick={e => e.stopPropagation()}
                            style={{
                              position: 'absolute', right: 8, top: '100%', zIndex: 90,
                              background: tc.tooltipBg, border: `1px solid ${tc.border}`,
                              borderRadius: 10, boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
                              minWidth: 180, padding: 6,
                            }}
                          >
                            {[
                              { label: 'View Analytics', icon: <BarChart2 size={12} />, action: () => onAnalyticsClick?.(asset.id) },
                              { label: 'Locate on Map', icon: <MapPin size={12} />, action: () => { onLocateOnMap?.(asset.id); setOpenMenuId(null); } },
                              { label: 'Export Data', icon: <FileDown size={12} />, action: () => setOpenMenuId(null) },
                            ].map((item, idx) => (
                              <button
                                key={idx}
                                onClick={() => { item.action(); setOpenMenuId(null); }}
                                style={{
                                  width: '100%', display: 'flex', alignItems: 'center', gap: 8,
                                  padding: '7px 12px', borderRadius: 6, fontSize: 11, fontWeight: 600,
                                  background: 'none', border: 'none', cursor: 'pointer',
                                  color: tc.textSubtle, transition: 'all 0.1s', textAlign: 'left',
                                }}
                                onMouseEnter={e => (e.currentTarget.style.background = tc.surfaceHover)}
                                onMouseLeave={e => (e.currentTarget.style.background = 'none')}
                              >
                                <span style={{ color: tc.accent }}>{item.icon}</span> {item.label}
                              </button>
                            ))}
                          </motion.div>
                        </>
                      )}
                    </AnimatePresence>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={10} style={{ padding: '40px 20px', textAlign: 'center', color: tc.textSubtle, fontSize: 12 }}>
                  No assets match your current filters
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// WIDGET 5 — Generic Curve Widget (with Threshold Settings button)
// ══════════════════════════════════════════════════════════════════════════════
const CustomTooltip: React.FC<{ active?: boolean; payload?: any[]; label?: string }> = ({ active, payload, label }) => {
  const tc = useAnalyticsTheme();
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: tc.tooltipBg, border: `1px solid ${tc.border}`, borderRadius: 8,
      padding: '8px 12px', boxShadow: '0 4px 16px rgba(0,0,0,0.2)', minWidth: 160,
    }}>
      <p style={{ fontSize: 10, fontWeight: 600, color: tc.textSubtle, marginBottom: 6 }}>{label}</p>
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 3 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, flexShrink: 0 }} />
          <span style={{ flex: 1, fontSize: 10, color: tc.textSubtle, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.name}</span>
          <span style={{ fontSize: 11, fontWeight: 700, color: tc.text }}>{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const GenericCurveWidget: React.FC<{
  layers: CurveLayer[];
  showThresholds: boolean;
  timeRange: string;
  onToggleLayer: (id: string) => void;
  thresholds: Record<string, ThresholdConfig>;
  onUpdateThreshold: (id: string, cfg: ThresholdConfig) => void;
  graphDotMode?: boolean;
}> = ({ layers, showThresholds, timeRange, onToggleLayer, thresholds, onUpdateThreshold, graphDotMode = false }) => {
  const tc = useAnalyticsTheme();
  const [zoomLevel, setZoomLevel] = useState(1);
  const [activeTab, setActiveTab] = useState<'analog' | 'points'>('analog');
  const [showLegend, setShowLegend] = useState(true);

  const chartData = useMemo(() => {
    if (layers.length === 0) return [];
    const base = generateData(layers[0].assetId, layers[0].dataType);
    return base.map((pt, i) => {
      const row: Record<string, any> = { time: pt.time };
      layers.forEach(l => {
        if (!l.visible) return;
        const d = generateData(l.assetId, l.dataType);
        row[l.id] = d[i]?.value ?? null;
      });
      return row;
    });
  }, [layers]);

  const visibleLayers = layers.filter(l => l.visible);

  const handleExport = () => {
    const csvRows = [
      ['Time', ...visibleLayers.map(l => `${l.label} (${l.unit})`)].join(','),
      ...chartData.map(row => [row.time, ...visibleLayers.map(l => row[l.id] ?? '')].join(',')),
    ];
    const blob = new Blob([csvRows.join('\n')], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'asset-analytics-export.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{
      background: tc.panelBg, border: `1px solid ${tc.border}`,
      borderRadius: 12, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 14px', borderBottom: `1px solid ${tc.border}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Activity size={14} style={{ color: tc.accent }} />
          <span style={{ fontSize: 12, fontWeight: 700, color: tc.text }}>Generic Curve Widget</span>
          <span style={{
            fontSize: 9, fontWeight: 600, padding: '2px 7px', borderRadius: 10,
            background: `${tc.accent}22`, color: tc.accent,
          }}>
            {visibleLayers.length} layers · {timeRange}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <IconBtn tc={tc} onClick={() => setZoomLevel(z => Math.max(0.5, z - 0.25))} title="Zoom out"><ZoomOut size={12} /></IconBtn>
          <span style={{ fontSize: 10, color: tc.textSubtle, minWidth: 32, textAlign: 'center' }}>{Math.round(zoomLevel * 100)}%</span>
          <IconBtn tc={tc} onClick={() => setZoomLevel(z => Math.min(4, z + 0.25))} title="Zoom in"><ZoomIn size={12} /></IconBtn>
          <IconBtn tc={tc} onClick={() => setZoomLevel(1)} title="Reset zoom"><RotateCcw size={12} /></IconBtn>
          <div style={{ width: 1, height: 18, background: tc.border, margin: '0 2px' }} />
          <IconBtn tc={tc} onClick={() => setShowLegend(v => !v)} title="Toggle legend" active={showLegend}>
            {showLegend ? <Eye size={12} /> : <EyeOff size={12} />}
          </IconBtn>
          {/* Threshold Settings — next to Download */}
          <ThresholdSettingsPopover
            layers={visibleLayers}
            thresholds={thresholds}
            onUpdateThreshold={onUpdateThreshold}
            tc={tc}
          />
          <IconBtn tc={tc} onClick={handleExport} title="Export CSV"><Download size={12} /></IconBtn>
        </div>
      </div>

      {/* Tab switcher */}
      <div style={{ display: 'flex', gap: 4, padding: '8px 14px', borderBottom: `1px solid ${tc.border}` }}>
        {(['analog', 'points'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '4px 12px', borderRadius: 6, fontSize: 11, fontWeight: 600, cursor: 'pointer',
              background: activeTab === tab ? tc.accent : tc.surface,
              color: activeTab === tab ? '#fff' : tc.textSubtle,
              border: `1px solid ${activeTab === tab ? tc.accent : tc.border}`,
              transition: 'all 0.15s',
            }}
          >
            {tab === 'analog' ? 'Analog Curves' : 'Point Cloud'}
          </button>
        ))}
      </div>

      {/* Chart area */}
      <div style={{ flex: 1, minHeight: 0, padding: '8px 8px 4px' }}>
        {visibleLayers.length === 0 ? (
          <div style={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
            <Activity size={36} style={{ color: tc.border }} />
            <p style={{ fontSize: 12, color: tc.textSubtle, textAlign: 'center' }}>
              Select assets and enable data layers from the right panel<br />to visualize curves here.
            </p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 8, right: 16, bottom: 8, left: 0 }}>
              <CartesianGrid key="gcw-grid" strokeDasharray="3 3" stroke={tc.gridLine} />
              <XAxis
                key="gcw-xaxis"
                dataKey="time"
                tick={{ fill: tc.textSubtleResolved, fontSize: 10 }}
                tickLine={{ stroke: tc.gridLine }}
                axisLine={{ stroke: tc.borderResolved }}
                interval={Math.max(1, Math.floor(chartData.length / 10))}
              />
              <YAxis
                key="gcw-yaxis"
                tick={{ fill: tc.textSubtleResolved, fontSize: 10 }}
                tickLine={{ stroke: tc.gridLine }}
                axisLine={{ stroke: tc.borderResolved }}
                width={42}
              />
              <Tooltip key="gcw-tooltip" content={<CustomTooltip />} />
              <Legend key="gcw-legend" wrapperStyle={{ fontSize: 10, color: tc.textSubtle, paddingTop: 4, display: showLegend ? 'block' : 'none' }} />
              {visibleLayers.filter(l => showThresholds && l.hasThreshold).map(l => {
                const tCfg = thresholds[l.id];
                const upperVal = tCfg ? tCfg.upper : (l.threshold ?? undefined);
                if (!upperVal || (tCfg && !tCfg.enabled)) return null;
                return (
                  <ReferenceLine
                    key={`thr-${l.id}`}
                    y={upperVal}
                    stroke={l.color}
                    strokeDasharray="6 3"
                    strokeWidth={1.5}
                    label={{ value: `↑ ${upperVal}`, fill: l.color, fontSize: 9, position: 'insideTopRight' }}
                  />
                );
              })}
              {visibleLayers.map(l => (
                <Line
                  key={`line-${l.id}`}
                  type={activeTab === 'points' ? 'linear' : 'monotone'}
                  dataKey={l.id}
                  name={l.label}
                  stroke={l.color}
                  strokeWidth={1.5}
                  dot={(activeTab === 'points' || graphDotMode) ? { r: 2, fill: l.color } : false}
                  activeDot={{ r: 4, fill: l.color, stroke: tc.panelBgResolved, strokeWidth: 2 }}
                  connectNulls
                />
              ))}
              <Brush
                key="gcw-brush"
                dataKey="time"
                height={20}
                stroke={tc.borderResolved}
                fill={tc.surfaceResolved}
                travellerWidth={6}
                style={{ fontSize: 9 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Layer badges with Clear All */}
      {visibleLayers.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, padding: '6px 12px 10px', borderTop: `1px solid ${tc.border}`, alignItems: 'center' }}>
          {visibleLayers.map(l => (
            <button
              key={l.id}
              onClick={() => onToggleLayer(l.id)}
              title={`Hide ${l.label}`}
              style={{
                display: 'flex', alignItems: 'center', gap: 4, padding: '2px 8px',
                borderRadius: 10, fontSize: 10, fontWeight: 600, cursor: 'pointer',
                background: `${l.color}1a`, color: l.color, border: `1px solid ${l.color}44`,
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: l.color }} />
              {l.label}
              <X size={8} />
            </button>
          ))}
          {visibleLayers.length > 1 && (
            <button
              onClick={() => visibleLayers.forEach(l => onToggleLayer(l.id))}
              title="Clear all active layers"
              style={{
                display: 'flex', alignItems: 'center', gap: 3, padding: '2px 8px',
                borderRadius: 10, fontSize: 10, fontWeight: 600, cursor: 'pointer',
                background: 'transparent', color: tc.textSubtle,
                border: `1px solid ${tc.border}`, marginLeft: 'auto',
                transition: 'all 0.15s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = '#DC322322';
                e.currentTarget.style.color = '#DC3223';
                e.currentTarget.style.borderColor = '#DC322366';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = tc.textSubtle;
                e.currentTarget.style.borderColor = tc.border;
              }}
            >
              <X size={9} /> Clear all
            </button>
          )}
        </div>
      )}
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// WIDGET 6 — Left Controls Panel (simplified — assets + comparison mode only)
// ══════════════════════════════════════════════════════════════════════════════
const ControlsPanel: React.FC<{
  assets: Asset[];
  selectedAssets: string[];
  onToggleAsset: (id: string) => void;
  assetTypeFilter: AssetType;
  onAssetTypeChange: (t: AssetType) => void;
  comparisonMode: ComparisonMode;
  onComparisonModeChange: (m: ComparisonMode) => void;
  // Single asset mode - movement multi-select
  selectedMovements: string[];
  onToggleMovement: (id: string) => void;
  // Multi-asset mode - per-asset movement
  assetMovements: Record<string, string>;
  onSetAssetMovement: (assetId: string, movementId: string) => void;
}> = ({
  assets, selectedAssets, onToggleAsset, assetTypeFilter, onAssetTypeChange,
  comparisonMode, onComparisonModeChange,
  selectedMovements, onToggleMovement,
  assetMovements, onSetAssetMovement,
}) => {
  const tc = useAnalyticsTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [assetsExpanded, setAssetsExpanded] = useState(true);

  const filteredAssets = assets.filter(a =>
    (assetTypeFilter === 'All' || a.type === assetTypeFilter) &&
    a.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sec: React.CSSProperties = { borderBottom: `1px solid ${tc.border}` };
  const secHeader: React.CSSProperties = {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '9px 12px', cursor: 'pointer', userSelect: 'none',
    fontSize: 10, fontWeight: 700, letterSpacing: '0.07em', textTransform: 'uppercase',
    color: tc.textSubtle,
  };

  return (
    <div style={{
      background: tc.panelBg, border: `1px solid ${tc.border}`,
      borderRadius: 12, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden',
    }}>
      {/* Comparison Mode */}
      <div style={{ padding: '10px 12px', borderBottom: `1px solid ${tc.border}` }}>
        <p style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: tc.textSubtle, marginBottom: 6 }}>Comparison Mode</p>
        <div style={{ display: 'flex', gap: 4 }}>
          {(['single', 'multi'] as ComparisonMode[]).map(m => (
            <button
              key={m}
              onClick={() => onComparisonModeChange(m)}
              style={{
                flex: 1, padding: '5px 6px', borderRadius: 6, fontSize: 10, fontWeight: 600,
                background: comparisonMode === m ? tc.accent : tc.surface,
                color: comparisonMode === m ? '#fff' : tc.textSubtle,
                border: `1px solid ${comparisonMode === m ? tc.accent : tc.border}`,
                cursor: 'pointer', transition: 'all 0.15s',
              }}
            >
              {m === 'single' ? 'Single' : 'Multi'}
            </button>
          ))}
        </div>
        {/* Mode description */}
        <p style={{ fontSize: 9, color: tc.textSubtle, marginTop: 5, lineHeight: 1.4 }}>
          {comparisonMode === 'single'
            ? 'Deep-dive: overlay multiple historical movements for one asset.'
            : 'Fleet: compare one movement per asset with shared metric.'}
        </p>
      </div>

      {/* Asset Type */}
      <div style={{ padding: '8px 12px', borderBottom: `1px solid ${tc.border}` }}>
        <p style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: tc.textSubtle, marginBottom: 5 }}>Asset Type</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
          {(['All', 'PM', 'SIG', 'TC'] as AssetType[]).map(t => (
            <button
              key={t}
              onClick={() => onAssetTypeChange(t)}
              style={{
                padding: '3px 8px', borderRadius: 10, fontSize: 10, fontWeight: 600,
                background: assetTypeFilter === t ? `${tc.accent}22` : tc.surface,
                color: assetTypeFilter === t ? tc.accent : tc.textSubtle,
                border: `1px solid ${assetTypeFilter === t ? tc.accent : tc.border}`,
                cursor: 'pointer', transition: 'all 0.15s',
              }}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', minHeight: 0 }}>
        {/* Assets section */}
        <div style={sec}>
          <div style={secHeader} onClick={() => setAssetsExpanded(v => !v)}>
            <span>Assets ({selectedAssets.length}/{filteredAssets.length})</span>
            <ChevronDown size={11} style={{ transform: assetsExpanded ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
          </div>
          {assetsExpanded && (
            <div style={{ padding: '0 10px 10px' }}>
              <div style={{ position: 'relative', marginBottom: 6 }}>
                <Search size={11} style={{ position: 'absolute', left: 7, top: '50%', transform: 'translateY(-50%)', color: tc.textSubtle }} />
                <input
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search…"
                  style={{
                    width: '100%', padding: '4px 6px 4px 22px', borderRadius: 5, fontSize: 10,
                    background: tc.surface, border: `1px solid ${tc.border}`,
                    color: tc.text, outline: 'none', boxSizing: 'border-box',
                  }}
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {filteredAssets.map(a => {
                  const sel = selectedAssets.includes(a.id);
                  const greyed = comparisonMode === 'single' && selectedAssets.length > 0 && !sel;
                  const assetMovements_forAsset = MOCK_MOVEMENTS.filter(m => m.assetId === a.id);

                  return (
                    <div key={a.id}>
                      <button
                        onClick={() => onToggleAsset(a.id)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: 7, padding: '5px 7px', borderRadius: 5,
                          background: sel ? `${tc.accent}18` : 'transparent',
                          border: `1px solid ${sel ? tc.accent : 'transparent'}`,
                          cursor: 'pointer', textAlign: 'left', width: '100%', transition: 'all 0.15s',
                          opacity: greyed ? 0.4 : 1,
                        }}
                      >
                        <span style={{ width: 9, height: 9, borderRadius: 2, background: a.color, flexShrink: 0 }} />
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 11, fontWeight: 600, color: tc.text, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{a.name}</div>
                          <div style={{ fontSize: 9, color: tc.textSubtle }}>{a.zone}</div>
                        </div>
                        <SeverityBadge severity={a.status} small />
                        {sel && <Check size={9} style={{ color: tc.accent, flexShrink: 0 }} />}
                      </button>

                      {/* Single mode: movement multi-select for selected asset */}
                      {comparisonMode === 'single' && sel && assetMovements_forAsset.length > 0 && (
                        <div style={{ marginLeft: 10, marginTop: 3, padding: '6px 8px', background: tc.surface, borderRadius: 6, border: `1px solid ${tc.border}` }}>
                          <p style={{ fontSize: 8, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: tc.textSubtle, marginBottom: 4 }}>
                            Movements (multi-select)
                          </p>
                          {assetMovements_forAsset.map(mv => {
                            const mvSel = selectedMovements.includes(mv.id);
                            return (
                              <button
                                key={mv.id}
                                onClick={e => { e.stopPropagation(); onToggleMovement(mv.id); }}
                                style={{
                                  display: 'flex', alignItems: 'center', gap: 5, width: '100%',
                                  padding: '3px 4px', borderRadius: 3, marginBottom: 2,
                                  background: mvSel ? `${tc.accent}15` : 'transparent',
                                  border: `1px solid ${mvSel ? tc.accent + '50' : 'transparent'}`,
                                  cursor: 'pointer', textAlign: 'left',
                                }}
                              >
                                <div style={{
                                  width: 11, height: 11, borderRadius: 2, flexShrink: 0,
                                  border: `1.5px solid ${mvSel ? tc.accent : tc.border}`,
                                  background: mvSel ? tc.accent : 'transparent',
                                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}>
                                  {mvSel && <Check size={7} color="#fff" />}
                                </div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                  <div style={{ fontSize: 9, fontWeight: 600, color: tc.text }}>{mv.id}</div>
                                  <div style={{ fontSize: 8, color: tc.textSubtle }}>{mv.date}</div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* Multi mode: per-asset movement dropdown */}
                      {comparisonMode === 'multi' && sel && assetMovements_forAsset.length > 0 && (
                        <div style={{ marginLeft: 10, marginTop: 3 }}>
                          <div style={{ position: 'relative' }}>
                            <select
                              value={assetMovements[a.id] ?? ''}
                              onChange={e => { e.stopPropagation(); onSetAssetMovement(a.id, e.target.value); }}
                              onClick={e => e.stopPropagation()}
                              style={{
                                width: '100%', padding: '3px 22px 3px 6px', borderRadius: 4, fontSize: 9,
                                background: tc.surface, border: `1px solid ${tc.border}`,
                                color: tc.text, outline: 'none', cursor: 'pointer',
                                appearance: 'none', WebkitAppearance: 'none',
                              }}
                            >
                              <option value="">— Select movement —</option>
                              {assetMovements_forAsset.map(mv => (
                                <option key={mv.id} value={mv.id}>{mv.id} · {mv.date}</option>
                              ))}
                            </select>
                            <ChevronDown size={8} style={{ position: 'absolute', right: 5, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: tc.textSubtle }} />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// RIGHT PANEL — Contextual Info (accordion) + Data Layers + Threshold Controls
// ══════════════════════════════════════════════════════════════════════════════
const RightPanel: React.FC<{
  assets: Asset[];
  selectedAssets: string[];
  onNavigateToOverview: (id: string) => void;
  // Data layers
  selectedDataTypes: DataType[];
  onToggleDataType: (dt: DataType) => void;
  onClearAllDataLayers: () => void;
  comparisonMode: ComparisonMode;
  // Threshold controls
  showThresholds: boolean;
  onToggleThresholds: () => void;
  // Multi-asset movement per row (for context cards in multi mode)
  assetMovements: Record<string, string>;
  onSetAssetMovement: (assetId: string, movId: string) => void;
}> = ({
  assets, selectedAssets, onNavigateToOverview,
  selectedDataTypes, onToggleDataType, onClearAllDataLayers,
  comparisonMode, showThresholds, onToggleThresholds,
  assetMovements, onSetAssetMovement,
}) => {
  const tc = useAnalyticsTheme();
  const selected = assets.filter(a => selectedAssets.includes(a.id));
  const [infoExpanded, setInfoExpanded] = useState(true);
  const [layersExpanded, setLayersExpanded] = useState(true);

  // Multi-asset: enforce common unit — grey out incompatible data types
  const activeDataType = comparisonMode === 'multi' && selectedDataTypes.length > 0
    ? selectedDataTypes[0]
    : null;

  const SectionHeader = ({ label, expanded, onToggle, badge }: { label: string; expanded: boolean; onToggle: () => void; badge?: React.ReactNode }) => (
    <div
      onClick={onToggle}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '10px 12px', cursor: 'pointer', userSelect: 'none',
        borderBottom: expanded ? `1px solid ${tc.border}` : 'none',
        transition: 'background 0.15s',
      }}
      onMouseEnter={e => (e.currentTarget.style.background = tc.surfaceHover)}
      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: tc.text }}>{label}</span>
        {badge}
      </div>
      {expanded ? <ChevronUp size={13} style={{ color: tc.textSubtle }} /> : <ChevronDown size={13} style={{ color: tc.textSubtle }} />}
    </div>
  );

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 8, height: '100%', overflowY: 'auto',
    }}>

      {/* ── 1. Contextual Info Card (Collapsible Accordion) ── */}
      <div style={{
        background: tc.panelBg, border: `1px solid ${tc.border}`,
        borderRadius: 12, overflow: 'hidden', flexShrink: 0,
      }}>
        <SectionHeader
          label="Contextual Info"
          expanded={infoExpanded}
          onToggle={() => setInfoExpanded(v => !v)}
          badge={
            <span style={{
              fontSize: 9, padding: '1px 6px', borderRadius: 8,
              background: `${tc.accent}22`, color: tc.accent, fontWeight: 700,
            }}>
              {selected.length}
            </span>
          }
        />
        <AnimatePresence initial={false}>
          {infoExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: 'easeInOut' }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{ padding: '10px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {selected.length === 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 0', gap: 8 }}>
                    <Info size={24} style={{ color: tc.border }} />
                    <p style={{ fontSize: 10, color: tc.textSubtle, textAlign: 'center' }}>Select assets to see contextual data</p>
                  </div>
                ) : selected.map(asset => {
                  const movements = MOCK_MOVEMENTS.filter(m => m.assetId === asset.id);
                  return (
                    <div key={asset.id} style={{
                      borderRadius: 8, overflow: 'hidden',
                      border: `1px solid ${tc.accent}30`,
                      background: `${tc.accent}06`,
                    }}>
                      <div style={{ padding: '8px 10px', borderBottom: `1px solid ${tc.border}` }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                          <span style={{ width: 9, height: 9, borderRadius: 2, background: asset.color }} />
                          <span style={{ fontSize: 11, fontWeight: 700, color: tc.text, flex: 1 }}>{asset.name}</span>
                          <SeverityBadge severity={asset.status} count={asset.activeAlarms} small />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3, fontSize: 10, color: tc.textSubtle }}>
                          <span>Type: <b style={{ color: tc.text }}>{asset.type}</b></span>
                          <span>Zone: <b style={{ color: tc.text }}>{asset.zone}</b></span>
                          <span>Health: <b style={{ color: asset.health >= 80 ? '#00C48C' : asset.health >= 60 ? '#FFA000' : '#FF4D4D' }}>{asset.health}%</b></span>
                          <span>Alarms: <b style={{ color: asset.activeAlarms > 0 ? '#FF4D4D' : '#00C48C' }}>{asset.activeAlarms}</b></span>
                        </div>
                        <div style={{ marginTop: 6, height: 3, background: tc.surface, borderRadius: 2, overflow: 'hidden' }}>
                          <div style={{
                            height: '100%', borderRadius: 2,
                            background: asset.health >= 80 ? '#00C48C' : asset.health >= 60 ? '#FFA000' : '#FF4D4D',
                            width: `${asset.health}%`,
                          }} />
                        </div>
                      </div>

                      {/* Movement selection per asset in multi mode */}
                      {comparisonMode === 'multi' && movements.length > 0 && (
                        <div style={{ padding: '6px 10px', borderBottom: `1px solid ${tc.border}` }}>
                          <p style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: tc.textSubtle, marginBottom: 4 }}>
                            Movement (1 per asset)
                          </p>
                          <div style={{ position: 'relative' }}>
                            <select
                              value={assetMovements[asset.id] ?? ''}
                              onChange={e => onSetAssetMovement(asset.id, e.target.value)}
                              style={{
                                width: '100%', padding: '4px 22px 4px 8px', borderRadius: 5, fontSize: 10,
                                background: tc.surface, border: `1px solid ${tc.border}`,
                                color: tc.text, outline: 'none', cursor: 'pointer',
                                appearance: 'none', WebkitAppearance: 'none',
                              }}
                            >
                              <option value="">— Select movement —</option>
                              {movements.map(mv => (
                                <option key={mv.id} value={mv.id}>{mv.id} · {mv.date}</option>
                              ))}
                            </select>
                            <ChevronDown size={9} style={{ position: 'absolute', right: 6, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: tc.textSubtle }} />
                          </div>
                        </div>
                      )}

                      {/* Latest movements in single mode */}
                      {comparisonMode === 'single' && movements.length > 0 && (
                        <div style={{ padding: '6px 10px', borderBottom: `1px solid ${tc.border}` }}>
                          <p style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: tc.textSubtle, marginBottom: 4 }}>Recent Movements</p>
                          {movements.slice(0, 2).map(m => (
                            <div key={m.id} style={{ marginBottom: 3 }}>
                              <div style={{ fontSize: 10, fontWeight: 600, color: tc.text }}>{m.id}</div>
                              <div style={{ fontSize: 9, color: tc.textSubtle }}>{m.date} · {m.duration}</div>
                            </div>
                          ))}
                        </div>
                      )}

                      <div style={{ padding: '6px 10px' }}>
                        <button
                          onClick={() => onNavigateToOverview(asset.id)}
                          style={{
                            width: '100%', padding: '5px 8px', borderRadius: 5, fontSize: 10, fontWeight: 600,
                            background: tc.surface, color: tc.textSubtle, border: `1px solid ${tc.border}`,
                            cursor: 'pointer',
                          }}
                        >
                          Asset Overview →
                        </button>
                      </div>
                    </div>
                  );
                })}

                {selected.length >= 2 && (
                  <div style={{
                    borderRadius: 8, padding: '10px',
                    border: '1px solid rgba(255,165,0,0.30)', background: 'rgba(255,165,0,0.08)',
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
                      <TrendingDown size={11} style={{ color: '#FFA000' }} />
                      <span style={{ fontSize: 10, fontWeight: 700, color: '#FFA000' }}>Performance Drift Detected</span>
                    </div>
                    <p style={{ fontSize: 10, color: tc.textSubtle, lineHeight: 1.5 }}>
                      {selected[0].name} shows a 14% divergence from {selected[1].name} in RMS vibration over the last 7 days.
                    </p>
                  </div>
                )}

                {selected.length > 0 && (
                  <div style={{ borderRadius: 8, padding: '10px', border: `1px solid ${tc.border}`, background: tc.surface }}>
                    <p style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', color: tc.textSubtle, letterSpacing: '0.05em', marginBottom: 8 }}>Fleet Summary</p>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                      <div>
                        <div style={{ fontSize: 20, fontWeight: 800, color: tc.text }}>
                          {Math.round(selected.reduce((s, a) => s + a.health, 0) / selected.length)}%
                        </div>
                        <div style={{ fontSize: 9, color: tc.textSubtle }}>Avg. Health</div>
                      </div>
                      <div>
                        <div style={{ fontSize: 20, fontWeight: 800, color: '#FF4D4D' }}>
                          {selected.reduce((s, a) => s + a.activeAlarms, 0)}
                        </div>
                        <div style={{ fontSize: 9, color: tc.textSubtle }}>Total Alarms</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── 2. Data Layers Panel ── */}
      <div style={{
        background: tc.panelBg, border: `1px solid ${tc.border}`,
        borderRadius: 12, overflow: 'hidden', flexShrink: 0,
      }}>
        <div
          onClick={() => setLayersExpanded(v => !v)}
          style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '10px 12px', cursor: 'pointer', userSelect: 'none',
            borderBottom: layersExpanded ? `1px solid ${tc.border}` : 'none',
          }}
          onMouseEnter={e => (e.currentTarget.style.background = tc.surfaceHover)}
          onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Layers size={12} style={{ color: tc.accent }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: tc.text }}>Data Layers</span>
            <span style={{
              fontSize: 9, padding: '1px 6px', borderRadius: 8,
              background: `${tc.accent}22`, color: tc.accent, fontWeight: 700,
            }}>
              {selectedDataTypes.length}/{Object.keys(DATA_TYPE_CONFIG).length}
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {selectedDataTypes.length > 0 && (
              <button
                onClick={e => { e.stopPropagation(); onClearAllDataLayers(); }}
                title="Clear all data layers"
                style={{
                  display: 'flex', alignItems: 'center', gap: 3,
                  padding: '2px 7px', borderRadius: 8, fontSize: 9, fontWeight: 600, cursor: 'pointer',
                  background: '#DC322212', color: '#DC3223',
                  border: '1px solid #DC322330',
                }}
              >
                <X size={8} /> Clear
              </button>
            )}
            {layersExpanded ? <ChevronUp size={13} style={{ color: tc.textSubtle }} /> : <ChevronDown size={13} style={{ color: tc.textSubtle }} />}
          </div>
        </div>

        <AnimatePresence initial={false}>
          {layersExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: 'easeInOut' }}
              style={{ overflow: 'hidden' }}
            >
              <div style={{ padding: '8px 10px', display: 'flex', flexDirection: 'column', gap: 2 }}>
                {/* Multi-asset: common unit enforcement hint */}
                {comparisonMode === 'multi' && selectedAssets.length > 1 && (
                  <div style={{
                    display: 'flex', alignItems: 'flex-start', gap: 6, padding: '6px 8px',
                    borderRadius: 6, marginBottom: 4,
                    background: '#FFA00012', border: '1px solid #FFA00030',
                  }}>
                    <AlertTriangle size={11} style={{ color: '#FFA000', flexShrink: 0, marginTop: 1 }} />
                    <p style={{ fontSize: 9, color: '#FFA000', lineHeight: 1.4 }}>
                      Multi-asset mode: only one metric at a time for consistent comparison.
                    </p>
                  </div>
                )}

                {(Object.entries(DATA_TYPE_CONFIG) as [DataType, typeof DATA_TYPE_CONFIG[DataType]][]).map(([dt, cfg]) => {
                  const active = selectedDataTypes.includes(dt);
                  // In multi-asset mode, grey out incompatible data types
                  const isGreyed = comparisonMode === 'multi' && selectedAssets.length > 1 && activeDataType !== null && !active;

                  return (
                    <button
                      key={dt}
                      onClick={() => {
                        if (comparisonMode === 'multi' && selectedAssets.length > 1 && !active) {
                          // Replace current selection with this one (single metric enforcement)
                          selectedDataTypes.forEach(d => { if (d !== dt) onToggleDataType(d); });
                        }
                        onToggleDataType(dt);
                      }}
                      style={{
                        display: 'flex', alignItems: 'center', gap: 7, padding: '6px 8px', borderRadius: 6,
                        background: active ? `${cfg.color}18` : 'transparent',
                        border: `1px solid ${active ? cfg.color : 'transparent'}`,
                        cursor: 'pointer', textAlign: 'left', width: '100%', transition: 'all 0.15s',
                        opacity: isGreyed ? 0.35 : 1,
                      }}
                    >
                      <span style={{ width: 9, height: 9, borderRadius: '50%', background: active ? cfg.color : tc.border, flexShrink: 0 }} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 11, fontWeight: 600, color: active ? tc.text : tc.textSubtle, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{cfg.label}</div>
                        <div style={{ fontSize: 9, color: tc.textSubtle }}>{cfg.unit}</div>
                      </div>
                      {active ? <Eye size={9} style={{ color: cfg.color, flexShrink: 0 }} /> : <EyeOff size={9} style={{ color: tc.border, flexShrink: 0 }} />}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── 3. Threshold Controls ── */}
      <div style={{
        background: tc.panelBg, border: `1px solid ${tc.border}`,
        borderRadius: 12, overflow: 'hidden', flexShrink: 0,
      }}>
        <div style={{ padding: '10px 12px' }}>
          <p style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: tc.textSubtle, marginBottom: 8 }}>Thresholds</p>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: tc.text }}>Show Thresholds</div>
              <div style={{ fontSize: 9, color: tc.textSubtle, marginTop: 1 }}>Applies to all active curves</div>
            </div>
            <ToggleSwitch checked={showThresholds} onChange={onToggleThresholds} tc={tc} />
          </div>
        </div>
      </div>

    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// WIDGET 8 — Macro Statistics Widget
// ══════════════════════════════════════════════════════════════════════════════
const MacroStatisticsWidget: React.FC<{ selectedAssets: string[] }> = ({ selectedAssets }) => {
  const tc = useAnalyticsTheme();
  const [activeMetric, setActiveMetric] = useState<'health' | 'duration' | 'drift'>('health');

  const metrics = [
    { id: 'health' as const,   label: 'Health Evolution',  color: '#00C48C' },
    { id: 'duration' as const, label: 'Movement Duration', color: '#2850F0' },
    { id: 'drift' as const,    label: 'Performance Drift', color: '#FF4D4D' },
  ];

  const stats = [
    { label: 'Mean Value',  value: '89.4%', trend: 'down' as const,   tv: '-2.1%' },
    { label: 'Std. Dev.',   value: '4.2',   trend: 'up' as const,     tv: '+0.5'  },
    { label: 'MTBF (Avg)', value: '1.2k h', trend: 'stable' as const, tv: '0%'   },
    { label: 'Anomalies',   value: '3',     trend: 'up' as const,     tv: '+1'   },
  ];

  const assetColors = ['#2850F0', '#00C48C', '#FFA000', '#FF4D4D', '#9C27B0'];
  const trendColor = (t: 'up'|'down'|'stable') => t === 'up' ? '#00C48C' : t === 'down' ? '#FF4D4D' : '#94A3B8';

  const chartTooltipStyle = {
    contentStyle: {
      backgroundColor: tc.tooltipBgResolved, border: `1px solid ${tc.borderResolved}`,
      borderRadius: 8, fontSize: 10, color: tc.text,
    },
    itemStyle: { color: tc.text, fontWeight: 600 },
  };

  return (
    <div style={{
      display: 'flex', background: tc.panelBg, border: `1px solid ${tc.border}`,
      borderRadius: 12, overflow: 'hidden', minHeight: 400,
    }}>
      {/* Left: metric selection */}
      <div style={{ width: 200, borderRight: `1px solid ${tc.border}`, display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '10px 12px', borderBottom: `1px solid ${tc.border}` }}>
          <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: tc.textSubtle }}>Analysis Metrics</span>
        </div>
        <div style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
          {metrics.map(m => (
            <button
              key={m.id}
              onClick={() => setActiveMetric(m.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 8, padding: '9px 10px',
                borderRadius: 7, border: `1px solid ${activeMetric === m.id ? m.color : tc.border}`,
                background: activeMetric === m.id ? `${m.color}18` : 'transparent',
                cursor: 'pointer', textAlign: 'left', transition: 'all 0.15s',
              }}
            >
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: m.color, flexShrink: 0 }} />
              <span style={{ fontSize: 11, fontWeight: 600, color: activeMetric === m.id ? tc.text : tc.textSubtle }}>{m.label}</span>
            </button>
          ))}
        </div>
        <div style={{ margin: 8, padding: 10, background: `${tc.accent}12`, borderRadius: 8, border: `1px solid ${tc.accent}25` }}>
          <p style={{ fontSize: 9, color: tc.textSubtle, lineHeight: 1.5 }}>
            Macro-statistics compare timestamped metrics over days/weeks to detect gradual drift invisible in single movements.
          </p>
        </div>
      </div>

      {/* Center: chart */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ padding: '10px 14px', borderBottom: `1px solid ${tc.border}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: metrics.find(m => m.id === activeMetric)?.color, flexShrink: 0 }} />
            <span style={{ fontSize: 11, fontWeight: 700, color: tc.text }}>
              {metrics.find(m => m.id === activeMetric)?.label} · Fleet Comparison
            </span>
          </div>
          <IconBtn tc={tc} title="Download chart"><Download size={12} /></IconBtn>
        </div>
        <div style={{ flex: 1, padding: '12px', minHeight: 260 }}>
          <ResponsiveContainer width="100%" height="100%">
            {activeMetric === 'health' ? (
              <LineChart data={MACRO_TREND_DATA}>
                <CartesianGrid key="mh-grid" strokeDasharray="3 3" stroke={tc.gridLine} vertical={false} />
                <XAxis key="mh-x" dataKey="date" axisLine={false} tickLine={false} tick={{ fill: tc.textSubtleResolved, fontSize: 9 }} dy={6} />
                <YAxis key="mh-y" axisLine={false} tickLine={false} tick={{ fill: tc.textSubtleResolved, fontSize: 9 }} domain={[0, 100]} />
                <Tooltip key="mh-tip" {...chartTooltipStyle} />
                <Legend key="mh-leg" iconType="circle" wrapperStyle={{ fontSize: 9, color: tc.textSubtleResolved }} />
                {(selectedAssets.length > 0 ? selectedAssets : ['RBC_01', 'RBC_03', 'NTG_01']).map((assetId, idx) => (
                  <Line
                    key={`mh-line-${assetId}`}
                    type="monotone"
                    dataKey={assetId.replace('_', '_')}
                    name={assetId.replace('_', '-')}
                    stroke={assetColors[idx % assetColors.length]}
                    strokeWidth={2}
                    dot={{ r: 3, strokeWidth: 2, stroke: tc.panelBgResolved, fill: assetColors[idx % assetColors.length] }}
                    activeDot={{ r: 5, strokeWidth: 0 }}
                  />
                ))}
              </LineChart>
            ) : activeMetric === 'duration' ? (
              <BarChart data={MACRO_TREND_DATA}>
                <CartesianGrid key="md-grid" strokeDasharray="3 3" stroke={tc.gridLine} vertical={false} />
                <XAxis key="md-x" dataKey="date" axisLine={false} tickLine={false} tick={{ fill: tc.textSubtleResolved, fontSize: 9 }} dy={6} />
                <YAxis key="md-y" axisLine={false} tickLine={false} tick={{ fill: tc.textSubtleResolved, fontSize: 9 }} />
                <Tooltip key="md-tip" {...chartTooltipStyle} />
                <Bar key="md-bar" dataKey="duration" name="Duration (h)" fill="#2850F0" radius={[4, 4, 0, 0]} barSize={18} />
              </BarChart>
            ) : (
              <AreaChart data={MACRO_TREND_DATA}>
                <defs key="mdr-defs">
                  <linearGradient id="drift-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#FF4D4D" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#FF4D4D" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid key="mdr-grid" strokeDasharray="3 3" stroke={tc.gridLine} vertical={false} />
                <XAxis key="mdr-x" dataKey="date" axisLine={false} tickLine={false} tick={{ fill: tc.textSubtleResolved, fontSize: 9 }} dy={6} />
                <YAxis key="mdr-y" axisLine={false} tickLine={false} tick={{ fill: tc.textSubtleResolved, fontSize: 9 }} />
                <Tooltip key="mdr-tip" {...chartTooltipStyle} />
                <Area key="mdr-area" type="monotone" dataKey="drift" name="Performance Drift" stroke="#FF4D4D" fill="url(#drift-grad)" strokeWidth={2} dot={{ r: 3, fill: '#FF4D4D', stroke: tc.panelBgResolved, strokeWidth: 2 }} />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Right: stats */}
      <div style={{ width: 180, borderLeft: `1px solid ${tc.border}`, display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '10px 12px', borderBottom: `1px solid ${tc.border}` }}>
          <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.07em', color: tc.textSubtle }}>Statistics</span>
        </div>
        <div style={{ flex: 1, overflow: 'auto', padding: 10, display: 'flex', flexDirection: 'column', gap: 8 }}>
          {stats.map((s, i) => (
            <div key={i} style={{ borderRadius: 7, padding: '8px 10px', background: tc.surface, border: `1px solid ${tc.border}` }}>
              <div style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: tc.textSubtle, marginBottom: 4 }}>{s.label}</div>
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 18, fontWeight: 800, color: tc.text }}>{s.value}</span>
                <span style={{
                  fontSize: 9, fontWeight: 700, padding: '2px 5px', borderRadius: 4,
                  background: `${trendColor(s.trend)}22`, color: trendColor(s.trend),
                }}>
                  {s.tv}
                </span>
              </div>
            </div>
          ))}
          <div style={{ paddingTop: 4 }}>
            <p style={{ fontSize: 9, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: tc.textSubtle, marginBottom: 6 }}>Detected Anomalies</p>
            <div style={{ borderRadius: 6, padding: '7px 10px', background: '#FF4D4D0a', border: '1px solid #FF4D4D20', display: 'flex', alignItems: 'center', gap: 7 }}>
              <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#FF4D4D', flexShrink: 0 }} className="animate-pulse" />
              <div>
                <div style={{ fontSize: 10, fontWeight: 700, color: tc.text }}>Drift Anomaly</div>
                <div style={{ fontSize: 9, color: tc.textSubtle }}>Mar 24, 2026</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ══════════════════════════════════════════════════════════════════════════════
// MAIN PAGE
// ══════════════════════════════════════════════════════════════════════════════
export const AssetAnalyticsPage: React.FC = () => {
  const tc = useAnalyticsTheme();

  // ── State ──────────────────────────────────────────────────────────────────
  const [selectedAssets, setSelectedAssets] = useState<string[]>(['RBC_01', 'RBC_02']);
  const [assetTypeFilter, setAssetTypeFilter] = useState<AssetType>('All');
  const [selectedDataTypes, setSelectedDataTypes] = useState<DataType[]>(['voltage', 'current']);
  const [showThresholds, setShowThresholds] = useState(true);
  const [comparisonMode, setComparisonMode] = useState<ComparisonMode>('multi');
  const [timeRange, setTimeRange] = useState('Last 24h');
  const [activeView, setActiveView] = useState<ActiveView>('table');
  const [leftPanelOpen, setLeftPanelOpen] = useState(true);
  const [rightPanelOpen, setRightPanelOpen] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [layerVisibility, setLayerVisibility] = useState<Record<string, boolean>>({});
  const [showSettings, setShowSettings] = useState(false);
  const [thresholds, setThresholds] = useState<Record<string, ThresholdConfig>>({});

  // Single asset mode — multi-movement selection
  const [selectedMovements, setSelectedMovements] = useState<string[]>([]);

  // Multi-asset mode — one movement per asset
  const [assetMovements, setAssetMovements] = useState<Record<string, string>>({});

  // User preferences
  const [userPrefs, setUserPrefs] = useState<UserPrefs>({
    defaultComparisonMode: 'multi',
    defaultDataLayers: ['voltage', 'current'],
    showThresholdsByDefault: true,
    graphDotMode: false,
    antialiasing: true,
    performanceMode: false,
    autoRefreshInterval: 30,
  });

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleToggleAsset = useCallback((id: string) => {
    if (comparisonMode === 'single') {
      setSelectedAssets(prev => prev.includes(id) ? [] : [id]);
      setSelectedMovements([]);
    } else {
      setSelectedAssets(prev => prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]);
    }
  }, [comparisonMode]);

  const handleSelectAll = useCallback((ids: string[]) => setSelectedAssets(ids), []);
  const handleClearAssets = useCallback(() => {
    setSelectedAssets([]);
    setSelectedMovements([]);
    setAssetMovements({});
  }, []);

  const handleToggleDataType = useCallback((dt: DataType) => {
    setSelectedDataTypes(prev => prev.includes(dt) ? prev.filter(d => d !== dt) : [...prev, dt]);
  }, []);

  const handleClearAllDataLayers = useCallback(() => setSelectedDataTypes([]), []);

  const handleToggleMovement = useCallback((id: string) => {
    setSelectedMovements(prev => prev.includes(id) ? prev.filter(m => m !== id) : [...prev, id]);
  }, []);

  const handleSetAssetMovement = useCallback((assetId: string, movId: string) => {
    setAssetMovements(prev => ({ ...prev, [assetId]: movId }));
  }, []);

  const layers: CurveLayer[] = useMemo(() => {
    const assetIds = comparisonMode === 'single' ? selectedAssets.slice(0, 1) : selectedAssets;
    return assetIds.flatMap(assetId => {
      const asset = MOCK_ASSETS.find(a => a.id === assetId);
      if (!asset) return [];
      return selectedDataTypes.map(dt => {
        const cfg = DATA_TYPE_CONFIG[dt];
        const id = `${assetId}_${dt}`;
        return {
          id, assetId, dataType: dt,
          label: `${asset.name} · ${cfg.label}`,
          color: dt === 'voltage' ? asset.color : cfg.color,
          visible: layerVisibility[id] !== false,
          unit: cfg.unit,
          hasThreshold: cfg.hasThreshold,
          threshold: cfg.threshold,
        };
      });
    });
  }, [selectedAssets, selectedDataTypes, comparisonMode, layerVisibility]);

  const handleToggleLayer = useCallback((id: string) => {
    setLayerVisibility(prev => ({ ...prev, [id]: prev[id] === false ? true : false }));
  }, []);

  const handleUpdateThreshold = useCallback((id: string, cfg: ThresholdConfig) => {
    setThresholds(prev => ({ ...prev, [id]: cfg }));
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1200);
  };

  const handleExport = () => {
    const blob = new Blob(['Asset Analytics Export\nDate: ' + new Date().toISOString()], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'fleet-analytics.csv'; a.click();
    URL.revokeObjectURL(url);
  };

  const handleSavePrefs = (p: UserPrefs) => {
    setUserPrefs(p);
    setShowThresholds(p.showThresholdsByDefault);
  };

  const views: { id: ActiveView; label: string; icon: React.ReactNode }[] = [
    { id: 'table',     label: 'Asset Table',   icon: <Table2 size={13} /> },
    { id: 'map',       label: 'Map View',      icon: <Map size={13} /> },
    { id: 'analytics', label: 'Curve Analysis',icon: <Activity size={13} /> },
    { id: 'macro',     label: 'Macro Stats',   icon: <BarChart2 size={13} /> },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, padding: '16px', minHeight: '100%', background: tc.pageBg }}>

      {/* ── Global Settings Modal ── */}
      <AnimatePresence>
        {showSettings && (
          <GlobalSettingsModal
            open={showSettings}
            onClose={() => setShowSettings(false)}
            prefs={userPrefs}
            onSave={handleSavePrefs}
            tc={tc}
          />
        )}
      </AnimatePresence>

      {/* ── Page Header ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 800, color: tc.text, margin: 0 }}>Asset Analytics</h1>
          <p style={{ fontSize: 11, color: tc.textSubtle, margin: '3px 0 0' }}>
            Fleet-level analytical workspace · {MOCK_ASSETS.length} assets monitored
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 9, color: tc.textSubtle, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
            Last updated: {new Date().toLocaleTimeString()}
          </span>
          <IconBtn tc={tc} onClick={handleRefresh} title="Refresh data">
            <RefreshCw size={13} style={{ animation: isRefreshing ? 'spin 1s linear infinite' : 'none' }} />
          </IconBtn>
          <IconBtn tc={tc} onClick={() => setShowSettings(true)} title="Global Settings" active={showSettings}>
            <Settings size={13} />
          </IconBtn>
        </div>
      </div>

      {/* ── KPI Header ── */}
      <GlobalKPIHeader assets={MOCK_ASSETS} />

      {/* ── Filter Bar ── */}
      <FilterContextBar
        assetType={assetTypeFilter}
        setAssetType={setAssetTypeFilter}
        timeRange={timeRange}
        setTimeRange={setTimeRange}
        comparisonMode={comparisonMode}
        setComparisonMode={m => { setComparisonMode(m); setSelectedMovements([]); }}
        onExport={handleExport}
        onClearAssets={handleClearAssets}
      />

      {/* ── View Tabs ── */}
      <div style={{ display: 'flex', gap: 4, borderBottom: `2px solid ${tc.border}`, paddingBottom: 0 }}>
        {views.map(view => (
          <button
            key={view.id}
            onClick={() => setActiveView(view.id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '8px 14px', borderRadius: '6px 6px 0 0',
              fontSize: 12, fontWeight: 600, cursor: 'pointer',
              background: activeView === view.id ? tc.panelBg : 'transparent',
              color: activeView === view.id ? tc.accent : tc.textSubtle,
              border: `1px solid ${activeView === view.id ? tc.border : 'transparent'}`,
              boxShadow: activeView === view.id ? `inset 0 -2px 0 ${tc.accent}` : 'none',
              transition: 'all 0.15s', position: 'relative', bottom: -2,
            }}
          >
            {view.icon} {view.label}
            {view.id === 'table' && selectedAssets.length > 0 && (
              <span style={{
                padding: '1px 5px', borderRadius: 8, fontSize: 9, fontWeight: 700,
                background: `${tc.accent}22`, color: tc.accent,
              }}>
                {selectedAssets.length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── View Content ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeView}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          style={{ flex: 1 }}
        >
          {/* TABLE VIEW — standard data table, no chip removal */}
          {activeView === 'table' && (
            <div style={{ height: 'calc(100vh - 420px)', minHeight: 400 }}>
              <AssetTableAnalytics
                assets={MOCK_ASSETS}
                selectedAssets={selectedAssets}
                onToggleAsset={handleToggleAsset}
                onSelectAll={handleSelectAll}
                comparisonMode={comparisonMode}
                assetTypeFilter={assetTypeFilter}
                onAnalyticsClick={id => { handleToggleAsset(id); setActiveView('analytics'); }}
                onLocateOnMap={id => { if (!selectedAssets.includes(id)) handleToggleAsset(id); setActiveView('map'); }}
                onClearAll={handleClearAssets}
              />
            </div>
          )}

          {/* MAP VIEW */}
          {activeView === 'map' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <AssetMapView
                assets={assetTypeFilter === 'All' ? MOCK_ASSETS : MOCK_ASSETS.filter(a => a.type === assetTypeFilter)}
                selectedAssets={selectedAssets}
                onToggleAsset={handleToggleAsset}
              />
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {MOCK_ASSETS.filter(a => a.status !== 'ok').map(a => (
                  <button
                    key={a.id}
                    onClick={() => handleToggleAsset(a.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 8, padding: '6px 12px',
                      borderRadius: 8, cursor: 'pointer', transition: 'all 0.15s',
                      background: selectedAssets.includes(a.id) ? `${tc.accent}18` : tc.surface,
                      border: `1px solid ${selectedAssets.includes(a.id) ? tc.accent : tc.border}`,
                    }}
                  >
                    <span style={{ width: 7, height: 7, borderRadius: '50%', background: a.status === 'critical' ? '#FF4D4D' : a.status === 'major' ? '#FFA000' : '#2850F0' }} />
                    <span style={{ fontSize: 11, fontWeight: 600, color: tc.text }}>{a.name}</span>
                    <SeverityBadge severity={a.status} small />
                    {a.activeAlarms > 0 && (
                      <span style={{ fontSize: 9, fontWeight: 700, color: '#FF4D4D' }}>{a.activeAlarms}⚠</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ANALYTICS VIEW — 3 columns: controls | chart | right panel */}
          {activeView === 'analytics' && (
            <div style={{ display: 'flex', gap: 10, height: 'calc(100vh - 420px)', minHeight: 500 }}>
              {/* Left Controls Panel */}
              <AnimatePresence>
                {leftPanelOpen && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 220, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    style={{ flexShrink: 0, overflow: 'hidden' }}
                  >
                    <div style={{ width: 220, height: '100%' }}>
                      <ControlsPanel
                        assets={MOCK_ASSETS}
                        selectedAssets={selectedAssets}
                        onToggleAsset={handleToggleAsset}
                        assetTypeFilter={assetTypeFilter}
                        onAssetTypeChange={setAssetTypeFilter}
                        comparisonMode={comparisonMode}
                        onComparisonModeChange={m => { setComparisonMode(m); setSelectedMovements([]); }}
                        selectedMovements={selectedMovements}
                        onToggleMovement={handleToggleMovement}
                        assetMovements={assetMovements}
                        onSetAssetMovement={handleSetAssetMovement}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Toggle left panel */}
              <button
                onClick={() => setLeftPanelOpen(v => !v)}
                title={leftPanelOpen ? 'Collapse controls' : 'Expand controls'}
                style={{
                  alignSelf: 'center', flexShrink: 0, width: 20, height: 40,
                  borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: tc.surface, border: `1px solid ${tc.border}`, color: tc.textSubtle,
                }}
              >
                {leftPanelOpen ? <ChevronLeft size={12} /> : <ChevronRight size={12} />}
              </button>

              {/* Center: Curve Widget */}
              <div style={{ flex: 1, minWidth: 0, height: '100%' }}>
                <GenericCurveWidget
                  layers={layers}
                  showThresholds={showThresholds}
                  timeRange={timeRange}
                  onToggleLayer={handleToggleLayer}
                  thresholds={thresholds}
                  onUpdateThreshold={handleUpdateThreshold}
                  graphDotMode={userPrefs.graphDotMode}
                />
              </div>

              {/* Toggle right panel */}
              <button
                onClick={() => setRightPanelOpen(v => !v)}
                title={rightPanelOpen ? 'Collapse panel' : 'Expand panel'}
                style={{
                  alignSelf: 'center', flexShrink: 0, width: 20, height: 40,
                  borderRadius: 6, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: tc.surface, border: `1px solid ${tc.border}`, color: tc.textSubtle,
                }}
              >
                {rightPanelOpen ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
              </button>

              {/* Right Panel: Contextual Info (accordion) + Data Layers + Thresholds */}
              <AnimatePresence>
                {rightPanelOpen && (
                  <motion.div
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 240, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    style={{ flexShrink: 0, overflow: 'hidden' }}
                  >
                    <div style={{ width: 240, height: '100%', overflowY: 'auto' }}>
                      <RightPanel
                        assets={MOCK_ASSETS}
                        selectedAssets={selectedAssets}
                        onNavigateToOverview={() => {}}
                        selectedDataTypes={selectedDataTypes}
                        onToggleDataType={handleToggleDataType}
                        onClearAllDataLayers={handleClearAllDataLayers}
                        comparisonMode={comparisonMode}
                        showThresholds={showThresholds}
                        onToggleThresholds={() => setShowThresholds(v => !v)}
                        assetMovements={assetMovements}
                        onSetAssetMovement={handleSetAssetMovement}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* MACRO STATS VIEW */}
          {activeView === 'macro' && (
            <MacroStatisticsWidget selectedAssets={selectedAssets} />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default AssetAnalyticsPage;


