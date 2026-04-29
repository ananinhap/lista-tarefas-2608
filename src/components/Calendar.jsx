import React, { useState } from 'react';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  isSameMonth, 
  isSameDay, 
  addDays, 
  parseISO 
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Calendar({ tasks }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const renderHeader = () => {
    return (
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-slate-800 capitalize">
          {format(currentMonth, 'MMMM yyyy', { locale: ptBR })}
        </h2>
        <div className="flex gap-2">
          <button 
            onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-500"
            title="Mês anterior"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-500"
            title="Próximo mês"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    );
  };

  const renderDays = () => {
    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    return (
      <div className="grid grid-cols-7 mb-2 border-b border-slate-100 pb-2">
        {days.map(day => (
          <div key={day} className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
            {day}
          </div>
        ))}
      </div>
    );
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const cloneDay = day;
        
        // Buscar tarefas para este dia específico
        const dayTasks = tasks.filter(t => {
          if (!t.dueDate) return false;
          // Normalizar ambas as datas para comparação de dia/mês/ano apenas
          return isSameDay(parseISO(t.dueDate), cloneDay);
        });

        days.push(
          <div
            key={day.toString()}
            className={`relative min-h-[100px] sm:min-h-[120px] border-r border-b border-slate-50 p-2 transition-all ${
              !isSameMonth(day, monthStart) 
                ? "bg-slate-50/30 text-slate-300" 
                : "text-slate-700 bg-white"
            } ${isSameDay(day, new Date()) ? "bg-primary/[0.03]" : ""}`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className={`text-xs font-bold ${
                isSameDay(day, new Date()) 
                  ? "bg-primary text-white w-6 h-6 flex items-center justify-center rounded-full" 
                  : ""
              }`}>
                {format(day, "d")}
              </span>
            </div>
            
            <div className="space-y-1 max-h-[80px] overflow-y-auto no-scrollbar">
              {dayTasks.map(task => (
                <div 
                  key={task.id} 
                  className={`text-[9px] px-1.5 py-0.5 rounded-md truncate border leading-tight ${
                    task.completed 
                      ? 'bg-slate-50 border-slate-100 text-slate-300 line-through' 
                      : 'bg-primary/10 border-primary/20 text-primary font-semibold'
                  }`}
                  title={task.title}
                >
                  {task.title}
                </div>
              ))}
            </div>
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="grid grid-cols-7" key={day.toString()}>
          {days}
        </div>
      );
      days = [];
    }
    return <div className="rounded-2xl overflow-hidden border-t border-l border-slate-50 shadow-sm">{rows}</div>;
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-float border border-slate-100">
        {renderHeader()}
        {renderDays()}
        {renderCells()}
        <div className="mt-6 flex items-center gap-4 text-[10px] text-slate-400 font-medium">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            Tarefa Pendente
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-slate-200"></div>
            Tarefa Concluída
          </div>
        </div>
      </div>
    </div>
  );
}
