import React from 'react';
import TaskItem from './TaskItem';
import { LayoutList } from 'lucide-react';

export default function TaskList({ tasks, onToggle, onDelete }) {
  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 text-center border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50">
        <div className="bg-slate-100 p-4 rounded-full text-slate-400 mb-4">
          <LayoutList size={32} />
        </div>
        <h3 className="text-xl font-semibold text-text mb-2">Nenhuma tarefa encontrada</h3>
        <p className="text-text-muted max-w-sm">
          Você não tem tarefas aqui. Que tal adicionar uma nova e começar a organizar seu dia?
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {tasks.map(task => (
        <TaskItem 
          key={task.id} 
          task={task} 
          onToggle={onToggle} 
          onDelete={onDelete} 
        />
      ))}
    </div>
  );
}
