import React from 'react';
import { Calendar as CalendarIcon, Trash2, Check } from 'lucide-react';

const CATEGORY_STYLES = {
  work: 'bg-cat-work text-cat-work-text',
  personal: 'bg-cat-personal text-cat-personal-text',
  study: 'bg-cat-study text-cat-study-text',
  other: 'bg-cat-other text-cat-other-text',
};

const CATEGORY_LABELS = {
  work: 'TRABALHO',
  personal: 'PESSOAL',
  study: 'ESTUDO',
  other: 'OUTROS',
};

const PRIORITY_STYLES = {
  high: 'text-prio-high-text bg-prio-high',
  medium: 'text-prio-medium-text bg-prio-medium',
  low: 'text-prio-low-text bg-prio-low',
};

const PRIORITY_LABELS = {
  high: 'ALTA',
  medium: 'MÉDIA',
  low: 'BAIXA',
};

export default function TaskItem({ task, onToggle, onDelete }) {
  const isCompleted = task.completed;

  // Format date if exists
  const formattedDate = task.dueDate 
    ? new Date(task.dueDate).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })
    : null;

  return (
    <div className={`group flex items-center gap-4 p-4 mb-3 bg-surface rounded-2xl border border-border shadow-sm transition-all hover:shadow-md hover:border-primary/20 ${isCompleted ? 'task-completed bg-slate-50' : ''}`}>
      
      {/* Custom Checkbox */}
      <button 
        onClick={() => onToggle(task.id)}
        className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
          isCompleted 
            ? 'bg-primary border-primary text-white' 
            : 'border-slate-300 text-transparent hover:border-primary'
        }`}
      >
        <Check size={14} strokeWidth={3} className={isCompleted ? 'opacity-100' : 'opacity-0'} />
      </button>

      {/* Main Content */}
      <div className="flex-grow flex flex-col sm:flex-row sm:items-center justify-between gap-3 min-w-0">
        
        {/* Title */}
        <h3 className={`font-medium text-lg truncate transition-all ${isCompleted ? 'text-slate-500' : 'text-text'}`}>
          {task.title}
        </h3>

        {/* Metadata/Tags */}
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold shrink-0">
          
          {/* Category Tag */}
          <span className={`px-2.5 py-1 rounded-md ${CATEGORY_STYLES[task.category]}`}>
            {CATEGORY_LABELS[task.category]}
          </span>
          
          {/* Priority Tag */}
          <span className={`px-2.5 py-1 rounded-md ${PRIORITY_STYLES[task.priority]}`}>
            {PRIORITY_LABELS[task.priority]}
          </span>

          {/* Date */}
          {formattedDate && (
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-600 font-medium">
              <CalendarIcon size={12} />
              {formattedDate}
            </span>
          )}
        </div>
      </div>

      {/* Delete Button */}
      <button 
        onClick={() => onDelete(task.id)}
        className="flex-shrink-0 p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all"
        title="Excluir tarefa"
      >
        <Trash2 size={18} />
      </button>

    </div>
  );
}
