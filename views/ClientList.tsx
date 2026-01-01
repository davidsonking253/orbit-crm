import React, { useState } from 'react';
import { Client, ClientStatus } from '../types';
import { Search, Filter, MoreHorizontal, X } from 'lucide-react';

interface ClientListProps {
  clients: Client[];
  onClientClick: (id: string) => void;
}

export const ClientList: React.FC<ClientListProps> = ({ clients, onClientClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<ClientStatus | 'All'>('All');

  const filteredClients = clients.filter(client => {
    const term = searchTerm.toLowerCase();
    const matchesSearch = client.name.toLowerCase().includes(term) || 
                          client.company?.toLowerCase().includes(term);
    const matchesStatus = statusFilter === 'All' || client.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const clearSearch = () => setSearchTerm('');

  const StatusBadge = ({ status }: { status: ClientStatus }) => {
    const styles = {
      [ClientStatus.ACTIVE]: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      [ClientStatus.LEAD]: 'bg-indigo-100 text-indigo-700 border-indigo-200',
      [ClientStatus.FORMER]: 'bg-slate-100 text-slate-600 border-slate-200',
      [ClientStatus.ARCHIVED]: 'bg-slate-100 text-slate-400 border-slate-200',
    };
    return (
      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${styles[status]} shadow-sm`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">My Clients</h2>
          <p className="text-slate-500 text-sm font-medium">Manage your relationships and track revenue.</p>
        </div>
        
        <div className="flex gap-3">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search clients..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-9 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none w-full md:w-72 shadow-sm transition-all"
            />
            {searchTerm && (
              <button 
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-full hover:bg-slate-100 transition-colors"
              >
                <X size={14} />
              </button>
            )}
          </div>
          <div className="relative">
             <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as any)}
                className="pl-3 pr-8 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none appearance-none cursor-pointer shadow-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors min-w-[120px]"
             >
                <option value="All">All Status</option>
                {Object.values(ClientStatus).map(s => <option key={s} value={s}>{s}</option>)}
             </select>
             <Filter className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {filteredClients.length === 0 ? (
          <div className="p-16 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
               <Search className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="text-slate-900 font-bold text-lg mb-1">No clients found</h3>
            <p className="text-slate-500 max-w-xs mx-auto">
              {searchTerm ? `No results matching "${searchTerm}". Try a different keyword.` : "Get started by adding your first client."}
            </p>
            {searchTerm && (
               <button onClick={clearSearch} className="mt-4 text-indigo-600 font-medium text-sm hover:underline">Clear Search</button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/80 border-b border-slate-100 text-xs uppercase text-slate-500 font-bold tracking-wider backdrop-blur-sm">
                <tr>
                  <th className="px-6 py-4">Client Name</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 hidden md:table-cell">Next Follow-up</th>
                  <th className="px-6 py-4 text-right">Potential</th>
                  <th className="px-6 py-4 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredClients.map(client => (
                  <tr 
                    key={client.id} 
                    onClick={() => onClientClick(client.id)}
                    className="hover:bg-slate-50/80 cursor-pointer transition-all duration-200 group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold mr-3 border-2 border-white shadow-sm group-hover:border-indigo-100 transition-colors">
                            {client.name.charAt(0)}
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{client.name}</div>
                          {client.company && <div className="text-xs text-slate-500 font-medium">{client.company}</div>}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={client.status} />
                    </td>
                    <td className="px-6 py-4 hidden md:table-cell">
                       <span className={`text-sm font-medium ${
                           client.nextFollowUpDate && new Date(client.nextFollowUpDate) <= new Date() 
                           ? 'text-rose-600 bg-rose-50 px-2 py-1 rounded-md' 
                           : 'text-slate-500'
                       }`}>
                        {client.nextFollowUpDate ? new Date(client.nextFollowUpDate).toLocaleDateString() : '-'}
                       </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="font-bold text-slate-700 group-hover:text-emerald-600 transition-colors">
                        ${client.revenuePotential.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center text-slate-400">
                      <MoreHorizontal className="w-5 h-5 mx-auto group-hover:text-indigo-600 transition-colors" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};