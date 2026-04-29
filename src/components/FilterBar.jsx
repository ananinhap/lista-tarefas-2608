import React from 'react';

export default function FilterBar({ currentFilter, onFilterChange, totalTasks, pendingTasks, completedTasks }) {
  const filters = [
    { id: 'all', label: 'Todas', count: totalTasks },
    { id: 'pending', label: 'Pendentes', count: pendingTasks },
    { id: 'completed', label: 'Concluídas', count: completedTasks },
  ];

  return (
    <div className="flex items-center justify-between mb-6 border-b border-border pb-4">
      <div className="flex gap-2">
        {filters.map(filter => (
          <button
            key={filter.id}
            onClick={() => onFilterChange(filter.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              currentFilter === filter.id
                ? 'bg-primary text-white shadow-sm'
                : 'text-text-muted hover:bg-slate-100 hover:text-text'
            }`}
          >
            {filter.label}
            <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${
              currentFilter === filter.id 
                ? 'bg-white/20' 
                : 'bg-slate-200 text-slate-600'
            }`}>
              {filter.count}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
