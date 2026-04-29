import React from 'react';
import { LayoutDashboard, CalendarDays, LogOut, CheckSquare } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, onLogout }) {
  const navItems = [
    { id: 'tasks', label: 'Tarefas', icon: CheckSquare },
    { id: 'analytics', label: 'Análises', icon: LayoutDashboard },
    { id: 'calendar', label: 'Calendário', icon: CalendarDays },
  ];

  return (
    <nav className="w-full bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Logo / Brand */}
        <div 
          className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight cursor-pointer"
          onClick={() => setActiveTab('tasks')}
        >
          <div className="bg-primary/10 p-2 rounded-xl text-primary">
            <CheckSquare size={20} strokeWidth={2.5} />
          </div>
          <span className="hidden sm:inline">TaskFlow</span>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-2 sm:gap-8 text-sm font-medium">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all ${
                  isActive 
                    ? 'text-primary bg-primary/5' 
                    : 'text-slate-500 hover:text-primary hover:bg-slate-50'
                }`}
              >
                <Icon size={18} />
                <span className="hidden md:inline">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* User Action */}
        <button 
          onClick={onLogout}
          className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-red-500 transition-colors px-3 py-2 rounded-xl hover:bg-red-50"
        >
          <span className="hidden sm:inline">Sair</span>
          <LogOut size={18} />
        </button>
      </div>
    </nav>
  );
}
