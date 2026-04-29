import React, { useState } from 'react';
import { Plus, Calendar as CalendarIcon, Tag, Flag } from 'lucide-react';

const CATEGORIES = [
  { id: 'work', label: 'TRABALHO', colorClass: 'bg-cat-work text-cat-work-text' },
  { id: 'personal', label: 'PESSOAL', colorClass: 'bg-cat-personal text-cat-personal-text' },
  { id: 'study', label: 'ESTUDO', colorClass: 'bg-cat-study text-cat-study-text' },
  { id: 'other', label: 'OUTROS', colorClass: 'bg-cat-other text-cat-other-text' },
];

const PRIORITIES = [
  { id: 'high', label: 'ALTA', colorClass: 'text-prio-high-text bg-prio-high' },
  { id: 'medium', label: 'MÉDIA', colorClass: 'text-prio-medium-text bg-prio-medium' },
  { id: 'low', label: 'BAIXA', colorClass: 'text-prio-low-text bg-prio-low' },
];

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('work');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAddTask({
      id: crypto.randomUUID(),
      title,
      category,
      priority,
      dueDate,
      completed: false,
      createdAt: new Date().toISOString(),
    });

    setTitle('');
    setDueDate('');
  };

  return (
    <div className="bg-surface rounded-2xl p-6 shadow-soft border border-border mb-8">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        
        {/* Title Input */}
        <input
          type="text"
          placeholder="O que precisa ser feito?"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full text-xl font-medium placeholder:text-slate-300 outline-none border-b border-transparent focus:border-primary/20 pb-2 transition-colors bg-transparent"
        />

        <div className="flex flex-wrap items-center gap-4 text-sm mt-2">
          
          {/* Category Selector */}
          <div className="flex items-center gap-2">
            <Tag size={16} className="text-text-muted" />
            <div className="flex gap-1">
              {CATEGORIES.map(c => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
                    category === c.id 
                      ? c.colorClass + ' ring-2 ring-offset-1 ring-current/20' 
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="w-px h-6 bg-border hidden md:block"></div>

          {/* Priority Selector */}
          <div className="flex items-center gap-2">
            <Flag size={16} className="text-text-muted" />
            <div className="flex gap-1">
              {PRIORITIES.map(p => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPriority(p.id)}
                  className={`px-3 py-1 text-xs font-semibold rounded-full transition-all ${
                    priority === p.id 
                      ? p.colorClass + ' ring-2 ring-offset-1 ring-current/20' 
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="w-px h-6 bg-border hidden md:block"></div>

          {/* Date Selector */}
          <div className="flex items-center gap-2">
            <CalendarIcon size={16} className="text-text-muted" />
            <input 
              type="date" 
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="text-sm bg-slate-50 border border-border rounded-lg px-3 py-1.5 outline-none focus:border-primary focus:ring-1 focus:ring-primary text-text-muted"
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            disabled={!title.trim()}
            className="ml-auto bg-primary hover:bg-primary-hover text-white font-medium py-2 px-5 rounded-xl flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
          >
            <Plus size={18} />
            Adicionar
          </button>
        </div>
      </form>
    </div>
  );
}
