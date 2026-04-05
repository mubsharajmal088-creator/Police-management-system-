import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  Users, 
  ShieldAlert, 
  Search, 
  Plus, 
  Bell, 
  Settings, 
  LogOut,
  ChevronRight,
  Filter,
  MoreVertical,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_CASES, MOCK_OFFICERS } from './constants';
import { Case, Officer } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'cases' | 'officers'>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  const stats = {
    totalCases: MOCK_CASES.length,
    activeInvestigations: MOCK_CASES.filter(c => c.status === 'Under Investigation').length,
    officersOnDuty: MOCK_OFFICERS.filter(o => o.status === 'On Duty').length,
    pendingReports: 12
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-police-blue text-white flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="bg-white/10 p-2 rounded-lg">
            <ShieldAlert className="w-8 h-8 text-police-accent" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">SENTINEL</h1>
            <p className="text-xs text-white/60 uppercase tracking-widest">Police System</p>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          <SidebarLink 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
          />
          <SidebarLink 
            icon={<FileText size={20} />} 
            label="Case Management" 
            active={activeTab === 'cases'} 
            onClick={() => setActiveTab('cases')} 
          />
          <SidebarLink 
            icon={<Users size={20} />} 
            label="Officer Directory" 
            active={activeTab === 'officers'} 
            onClick={() => setActiveTab('officers')} 
          />
          <SidebarLink icon={<Bell size={20} />} label="Alerts & Dispatch" />
          <SidebarLink icon={<Settings size={20} />} label="Settings" />
        </nav>

        <div className="p-4 border-t border-white/10">
          <button className="flex items-center gap-3 w-full px-4 py-3 text-white/70 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">
          <div className="relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search cases, officers, or badge numbers..."
              className="w-full pl-10 pr-4 py-2 bg-slate-100 border-transparent focus:bg-white focus:border-police-accent rounded-xl outline-none transition-all text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <p className="text-sm font-semibold">Capt. John Miller</p>
                <p className="text-xs text-slate-500">Administrator</p>
              </div>
              <img 
                src="https://i.pravatar.cc/150?u=admin" 
                alt="Profile" 
                className="w-10 h-10 rounded-full border-2 border-police-accent/20"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div 
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-8"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">Command Overview</h2>
                    <p className="text-slate-500">Real-time operational status and metrics.</p>
                  </div>
                  <button className="bg-police-blue text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-police-blue/90 transition-colors shadow-lg shadow-police-blue/20">
                    <Plus size={20} />
                    <span>New Incident Report</span>
                  </button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <StatCard label="Total Cases" value={stats.totalCases} icon={<FileText className="text-blue-600" />} trend="+2 this week" />
                  <StatCard label="Active Investigations" value={stats.activeInvestigations} icon={<Clock className="text-orange-600" />} trend="High Priority" />
                  <StatCard label="Officers On Duty" value={stats.officersOnDuty} icon={<Users className="text-green-600" />} trend="78% capacity" />
                  <StatCard label="Pending Reports" value={stats.pendingReports} icon={<AlertCircle className="text-red-600" />} trend="Requires review" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Recent Cases */}
                  <div className="lg:col-span-2 glass-panel rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-6">
                      <h3 className="font-bold text-lg">Recent Incidents</h3>
                      <button className="text-police-accent text-sm font-medium hover:underline">View All</button>
                    </div>
                    <div className="space-y-4">
                      {MOCK_CASES.map(c => (
                        <React.Fragment key={c.id}>
                          <CaseItem caseData={c} />
                        </React.Fragment>
                      ))}
                    </div>
                  </div>

                  {/* Active Officers */}
                  <div className="glass-panel rounded-2xl p-6">
                    <h3 className="font-bold text-lg mb-6">Officers on Duty</h3>
                    <div className="space-y-4">
                      {MOCK_OFFICERS.filter(o => o.status === 'On Duty').map(o => (
                        <React.Fragment key={o.id}>
                          <OfficerItem officer={o} />
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'cases' && (
              <motion.div 
                key="cases"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Case Management</h2>
                  <div className="flex gap-3">
                    <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl flex items-center gap-2 hover:bg-slate-50 transition-colors">
                      <Filter size={18} />
                      <span>Filter</span>
                    </button>
                    <button className="bg-police-blue text-white px-4 py-2 rounded-xl flex items-center gap-2">
                      <Plus size={20} />
                      <span>Create Case</span>
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200">
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Case ID</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Incident</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Priority</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date</th>
                        <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {MOCK_CASES.map(c => (
                        <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="px-6 py-4 font-mono text-sm text-police-accent">{c.id}</td>
                          <td className="px-6 py-4">
                            <p className="font-semibold text-sm">{c.title}</p>
                            <p className="text-xs text-slate-500 truncate max-w-[200px]">{c.description}</p>
                          </td>
                          <td className="px-6 py-4">
                            <StatusBadge status={c.status} />
                          </td>
                          <td className="px-6 py-4">
                            <PriorityBadge priority={c.priority} />
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-500">{c.dateReported}</td>
                          <td className="px-6 py-4">
                            <button className="p-2 hover:bg-slate-200 rounded-lg transition-colors">
                              <MoreVertical size={18} className="text-slate-400" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {activeTab === 'officers' && (
              <motion.div 
                key="officers"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Officer Directory</h2>
                  <button className="bg-police-blue text-white px-4 py-2 rounded-xl flex items-center gap-2">
                    <Plus size={20} />
                    <span>Add Officer</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {MOCK_OFFICERS.map(o => (
                    <div key={o.id} className="glass-panel rounded-2xl p-6 flex flex-col items-center text-center">
                      <div className="relative mb-4">
                        <img 
                          src={o.avatar} 
                          alt={o.name} 
                          className="w-24 h-24 rounded-full border-4 border-white shadow-md"
                          referrerPolicy="no-referrer"
                        />
                        <div className={`absolute bottom-1 right-1 w-5 h-5 rounded-full border-4 border-white ${
                          o.status === 'On Duty' ? 'bg-green-500' : 'bg-slate-400'
                        }`}></div>
                      </div>
                      <h3 className="font-bold text-lg">{o.name}</h3>
                      <p className="text-police-accent font-medium text-sm">{o.rank}</p>
                      <p className="text-slate-500 text-xs mb-4">{o.badgeNumber}</p>
                      
                      <div className="w-full grid grid-cols-2 gap-2 mt-auto">
                        <div className="bg-slate-50 p-2 rounded-lg">
                          <p className="text-[10px] text-slate-400 uppercase font-bold">Department</p>
                          <p className="text-xs font-semibold">{o.department}</p>
                        </div>
                        <div className="bg-slate-50 p-2 rounded-lg">
                          <p className="text-[10px] text-slate-400 uppercase font-bold">Status</p>
                          <p className="text-xs font-semibold">{o.status}</p>
                        </div>
                      </div>
                      
                      <button className="mt-6 w-full py-2 border border-slate-200 rounded-xl text-sm font-medium hover:bg-slate-50 transition-colors">
                        View Profile
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all duration-200 ${
        active 
          ? 'bg-white/10 text-white shadow-inner' 
          : 'text-white/60 hover:text-white hover:bg-white/5'
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
      {active && <motion.div layoutId="active-pill" className="ml-auto w-1.5 h-1.5 bg-police-accent rounded-full" />}
    </button>
  );
}

function StatCard({ label, value, icon, trend }: { label: string, value: number | string, icon: React.ReactNode, trend: string }) {
  return (
    <div className="glass-panel rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-slate-100 rounded-lg">
          {icon}
        </div>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{trend}</span>
      </div>
      <p className="text-3xl font-bold mb-1">{value}</p>
      <p className="text-sm text-slate-500 font-medium">{label}</p>
    </div>
  );
}

interface CaseItemProps {
  caseData: Case;
}

function CaseItem({ caseData }: CaseItemProps) {
  return (
    <div className="flex items-center gap-4 p-4 hover:bg-slate-50 rounded-xl transition-colors border border-transparent hover:border-slate-100 group">
      <div className={`p-3 rounded-xl ${
        caseData.priority === 'High' ? 'bg-red-50 text-red-600' : 
        caseData.priority === 'Medium' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'
      }`}>
        <ShieldAlert size={20} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <h4 className="font-bold text-sm truncate">{caseData.title}</h4>
          <span className="text-[10px] font-mono text-slate-400">{caseData.id}</span>
        </div>
        <p className="text-xs text-slate-500 truncate">{caseData.description}</p>
      </div>
      <div className="text-right">
        <StatusBadge status={caseData.status} />
        <p className="text-[10px] text-slate-400 mt-1">{caseData.dateReported}</p>
      </div>
      <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-500 transition-colors" />
    </div>
  );
}

interface OfficerItemProps {
  officer: Officer;
}

function OfficerItem({ officer }: OfficerItemProps) {
  return (
    <div className="flex items-center gap-3 p-3 hover:bg-slate-50 rounded-xl transition-colors">
      <img 
        src={officer.avatar} 
        alt={officer.name} 
        className="w-10 h-10 rounded-full border border-slate-200"
        referrerPolicy="no-referrer"
      />
      <div className="flex-1">
        <p className="text-sm font-bold">{officer.name}</p>
        <p className="text-[10px] text-slate-500 uppercase font-bold">{officer.rank} • {officer.department}</p>
      </div>
      <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
    </div>
  );
}

function StatusBadge({ status }: { status: Case['status'] }) {
  const styles = {
    'Open': 'bg-blue-50 text-blue-700 border-blue-100',
    'Closed': 'bg-green-50 text-green-700 border-green-100',
    'Under Investigation': 'bg-orange-50 text-orange-700 border-orange-100'
  };
  
  return (
    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${styles[status]}`}>
      {status}
    </span>
  );
}

function PriorityBadge({ priority }: { priority: Case['priority'] }) {
  const styles = {
    'High': 'text-red-600',
    'Medium': 'text-orange-600',
    'Low': 'text-blue-600'
  };
  
  return (
    <div className="flex items-center gap-1.5">
      <div className={`w-1.5 h-1.5 rounded-full bg-current ${styles[priority]}`}></div>
      <span className={`text-[11px] font-bold ${styles[priority]}`}>{priority}</span>
    </div>
  );
}
