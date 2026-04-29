import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { CheckCircle2, Circle, Trophy, BarChart3 } from 'lucide-react';

const CATEGORY_COLORS = {
  work: '#3b82f6',
  personal: '#10b981',
  study: '#f59e0b',
  other: '#ec4899',
};

const PRIORITY_COLORS = {
  high: '#ef4444',
  medium: '#f97316',
  low: '#84cc16',
};

const CATEGORY_LABELS = {
  work: 'Trabalho',
  personal: 'Pessoal',
  study: 'Estudo',
  other: 'Outros',
};

const PRIORITY_LABELS = {
  high: 'Alta',
  medium: 'Média',
  low: 'Baixa',
};

export default function Dashboard({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const successRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  // Dados para o gráfico de Categoria
  const categoryData = Object.keys(CATEGORY_LABELS).map(key => ({
    name: CATEGORY_LABELS[key],
    value: tasks.filter(t => t.category === key).length,
    fill: CATEGORY_COLORS[key]
  })).filter(d => d.value > 0);

  // Dados para o gráfico de Prioridade
  const priorityData = Object.keys(PRIORITY_LABELS).map(key => ({
    name: PRIORITY_LABELS[key],
    value: tasks.filter(t => t.priority === key).length,
    fill: PRIORITY_COLORS[key]
  })).filter(d => d.value > 0);

  const stats = [
    { label: 'Total', value: total, icon: BarChart3, color: 'text-slate-600', bg: 'bg-slate-100' },
    { label: 'Concluídas', value: completed, icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Pendentes', value: pending, icon: Circle, color: 'text-orange-600', bg: 'bg-orange-100' },
    { label: 'Sucesso', value: `${successRate}%`, icon: Trophy, color: 'text-primary', bg: 'bg-primary/10' },
  ];

  if (total === 0) {
    return (
      <div className="bg-white rounded-3xl p-16 text-center shadow-float border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
          <BarChart3 size={40} />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Sem dados para exibir</h2>
        <p className="text-slate-500 mt-2 max-w-xs mx-auto">Adicione algumas tarefas primeiro para ver as análises do seu desempenho.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Grid de Estatísticas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="bg-white p-6 rounded-3xl shadow-soft border border-slate-50 flex flex-col items-center md:items-start">
              <div className={`${stat.bg} ${stat.color} p-2.5 rounded-xl mb-3`}>
                <Icon size={20} />
              </div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
              <p className="text-2xl font-black text-slate-800 mt-1">{stat.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Gráfico de Categorias */}
        <div className="bg-white p-8 rounded-3xl shadow-float border border-slate-50">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Tarefas por Categoria</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)'}}
                />
                <Bar dataKey="value" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gráfico de Prioridades */}
        <div className="bg-white p-8 rounded-3xl shadow-float border border-slate-50">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Distribuição de Prioridade</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={priorityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)'}}
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Cartão de Progresso */}
      <div className="bg-gradient-to-br from-primary to-primary-hover p-8 rounded-3xl text-white shadow-float relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold mb-2">Seu progresso atual</h3>
            <p className="text-white/80 text-sm max-w-sm">
              Você completou {successRate}% das suas tarefas totais. Continue assim para manter sua produtividade em alta!
            </p>
          </div>
          <div className="relative h-24 w-24 flex items-center justify-center">
             <svg className="h-full w-full transform -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-white/20"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 - (251.2 * successRate) / 100}
                  className="text-white transition-all duration-1000 ease-out"
                />
             </svg>
             <span className="absolute text-xl font-black">{successRate}%</span>
          </div>
        </div>
        {/* Elementos decorativos */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-48 h-48 bg-black/10 rounded-full blur-2xl"></div>
      </div>
    </div>
  );
}
