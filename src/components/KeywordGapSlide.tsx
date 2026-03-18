import React, { useState } from 'react';
import { Search, Download, ChevronUp, ChevronDown } from 'lucide-react';

interface KeywordData {
  keyword: string;
  intent: 'Informational' | 'Commercial' | 'Navigational' | 'Transactional';
  volume: number;
  kd: number;
  splashtop: number;
  teamviewer: number;
  anydesk: number;
  gmpc: number;
  category: 'weak' | 'missing';
}

const data: KeywordData[] = [
  { keyword: 'remote control software', intent: 'Commercial', volume: 1300, kd: 100, splashtop: 17, teamviewer: 1, anydesk: 3, gmpc: 10, category: 'weak' },
  { keyword: 'free remote access tools', intent: 'Commercial', volume: 880, kd: 48, splashtop: 38, teamviewer: 1, anydesk: 5, gmpc: 16, category: 'weak' },
  { keyword: 'free remote computer software', intent: 'Informational', volume: 880, kd: 56, splashtop: 57, teamviewer: 1, anydesk: 10, gmpc: 11, category: 'weak' },
  { keyword: 'remote desktop software for windows', intent: 'Informational', volume: 880, kd: 81, splashtop: 40, teamviewer: 7, anydesk: 2, gmpc: 6, category: 'weak' },
  { keyword: 'remote pc access software', intent: 'Commercial', volume: 480, kd: 67, splashtop: 51, teamviewer: 4, anydesk: 7, gmpc: 6, category: 'weak' },
  { keyword: 'remote control for pc', intent: 'Commercial', volume: 390, kd: 39, splashtop: 46, teamviewer: 7, anydesk: 5, gmpc: 13, category: 'weak' },
  { keyword: 'remote desktop connection', intent: 'Informational', volume: 14800, kd: 90, splashtop: 0, teamviewer: 6, anydesk: 3, gmpc: 13, category: 'missing' },
  { keyword: 'free remote desktop', intent: 'Informational', volume: 3600, kd: 88, splashtop: 0, teamviewer: 2, anydesk: 5, gmpc: 13, category: 'missing' },
  { keyword: 'how to remote view', intent: 'Informational', volume: 1900, kd: 31, splashtop: 0, teamviewer: 93, anydesk: 49, gmpc: 77, category: 'missing' },
  { keyword: 'remote access from computer', intent: 'Commercial', volume: 1300, kd: 100, splashtop: 0, teamviewer: 7, anydesk: 5, gmpc: 8, category: 'missing' },
  { keyword: 'setup remote access', intent: 'Informational', volume: 170, kd: 71, splashtop: 0, teamviewer: 7, anydesk: 5, gmpc: 16, category: 'missing' },
  { keyword: 'windows remote dekstop', intent: 'Informational', volume: 170, kd: 76, splashtop: 0, teamviewer: 82, anydesk: 8, gmpc: 23, category: 'missing' },
  { keyword: 'remote mac desktop', intent: 'Commercial', volume: 140, kd: 54, splashtop: 0, teamviewer: 32, anydesk: 5, gmpc: 24, category: 'missing' },
  { keyword: 'remote viewing', intent: 'Informational', volume: 18100, kd: 54, splashtop: 0, teamviewer: 48, anydesk: 75, gmpc: 0, category: 'missing' },
];

export const KeywordGapSlide = () => {
  const [activeTab, setActiveTab] = useState<'weak' | 'missing'>('weak');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'cloud' | 'ai'>('all');

  const filteredData = data.filter(item => {
    // Filter by tab
    if (item.category !== activeTab) return false;
    
    // Filter by category
    if (selectedFilter === 'cloud' && !item.keyword.includes('cloud')) return false;
    // For "AI", we'll just check if it contains "security" or "support" as a proxy for this demo if AI keywords aren't explicit
    if (selectedFilter === 'ai' && !['security', 'support'].some(k => item.keyword.includes(k))) return false;
    
    return true;
  });

  const formatVolume = (vol: number) => {
    return vol.toLocaleString();
  };

  const getDescription = () => {
    switch (activeTab) {
      case 'weak':
        return 'Weak keywords are search terms for which all of Splashtop\'s primary competitors rank higher than Splashtop.';
      case 'missing':
        return 'Missing keywords are search terms for which the majority of Splashtop\'s competitors rank, but Splashtop does not.';
      default:
        return '';
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-white p-8 font-sans">
      {/* Page Title */}
      <div className="mb-6">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 tracking-tight">Keyword Gap</h2>
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500 font-medium">Splashtop vs. Competitors - Strategic Opportunities</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 pl-1 mb-[-1px] z-10">
        <button 
          onClick={() => setActiveTab('weak')}
          className={`px-8 py-3 rounded-t-lg text-sm font-semibold transition-colors ${
            activeTab === 'weak' 
              ? 'bg-white text-red-600 border-t border-x border-gray-200 shadow-[0_-2px_4px_rgba(0,0,0,0.02)]' 
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200 border border-transparent'
          }`}
        >
          Weak Keywords
        </button>
        <button 
          onClick={() => setActiveTab('missing')}
          className={`px-8 py-3 rounded-t-lg text-sm font-semibold transition-colors ${
            activeTab === 'missing' 
              ? 'bg-white text-red-600 border-t border-x border-gray-200 shadow-[0_-2px_4px_rgba(0,0,0,0.02)]' 
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200 border border-transparent'
          }`}
        >
          Missing Keywords
        </button>
      </div>

      {/* Main Card */}
      <div className="border border-gray-200 rounded-b-xl rounded-tr-xl bg-white shadow-sm flex-1 flex flex-col overflow-hidden relative z-0">
        
        {/* Header / Filter Area */}
        <div className="p-6 pb-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center flex-shrink-0">
              <Search className="text-orange-500" size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900">Competitive Keyword Comparison</h3>
              <p className="text-sm text-gray-500 mt-1">
                {getDescription()}
              </p>
            </div>
          </div>
        </div>
        
        {/* Table */}
        <div className="flex-1 overflow-auto relative">
          <table className="w-full border-collapse">
            <thead className="bg-gray-100 sticky top-0 z-20">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 w-1/3 font-bold">Keyword</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 font-normal font-bold">Intent</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 font-bold">Volume</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 font-bold">KD</th>
                {/* Splashtop Column Header - Highlighted */}
                <th className="px-6 py-3 text-center text-xs font-bold text-gray-800 bg-orange-50 border-l border-orange-100">ST</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 font-bold">TV</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 font-bold">AD</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 font-bold">GMPC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredData.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50 transition-colors group">
                  <td className="px-6 py-3 text-sm text-gray-700 font-medium">{row.keyword}</td>
                  <td className="px-6 py-3 text-sm text-gray-500">{row.intent}</td>
                  <td className="px-6 py-3 text-sm text-gray-600 text-right font-mono">{formatVolume(row.volume)}</td>
                  <td className="px-6 py-3 text-sm text-gray-600 text-center">{row.kd}</td>
                  
                  {/* Splashtop Column - Highlighted */}
                  <td className="px-6 py-3 text-center bg-orange-50 border-l border-orange-100 group-hover:bg-orange-100 transition-colors">
                     <span className={`font-bold ${row.splashtop === 0 ? 'text-red-500' : 'text-gray-900'}`}>
                      {row.splashtop === 0 ? '0' : row.splashtop}
                    </span>
                  </td>
                  
                  <td className="px-6 py-3 text-center text-sm text-gray-500">
                    <span className={row.teamviewer === 0 ? 'text-red-400' : ''}>{row.teamviewer === 0 ? '0' : row.teamviewer}</span>
                  </td>
                  <td className="px-6 py-3 text-center text-sm text-gray-500">
                    <span className={row.anydesk === 0 ? 'text-red-400' : ''}>{row.anydesk === 0 ? '0' : row.anydesk}</span>
                  </td>
                  <td className="px-6 py-3 text-center text-sm text-gray-500">
                    <span className={row.gmpc === 0 ? 'text-red-400' : ''}>{row.gmpc === 0 ? '0' : row.gmpc}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {/* Custom Scrollbar visual - simulated with CSS classes on container, but we can add a visual indicator if needed */}
          <div className="absolute top-0 bottom-0 right-1 w-2 bg-transparent pointer-events-none">
             <div className="w-1.5 bg-gray-300 rounded-full h-1/3 mt-12 ml-auto opacity-50"></div>
          </div>
        </div>
        
        {/* Pagination / Footer (if needed to match card bottom) */}
        <div className="h-4 bg-white border-t border-gray-100"></div>
      </div>
    </div>
  );
};