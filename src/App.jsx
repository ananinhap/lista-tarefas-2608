import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import Calendar from './components/Calendar';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import { useTasks } from './hooks/useTasks';
import { supabase } from './lib/supabase';

function App() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('tasks');
  const [currentFilter, setCurrentFilter] = useState('all');
  
  // Hook de tarefas - ele lida internamente com o userId ser null
  const { tasks, loading, addTask, toggleTaskCompletion, deleteTask } = useTasks(session?.user?.id);

  useEffect(() => {
    // Busca sessão inicial
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setAuthLoading(false);
    });

    // Escuta mudanças na autenticação
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setAuthLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setActiveTab('tasks'); // Reseta a aba ao sair
  };

  // Enquanto verifica a sessão inicial
  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Se não estiver logado, mostra apenas a tela de login
  if (!session) {
    return <Login />;
  }

  // Lógica de filtragem e estatísticas (só roda se logado)
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.completed).length;
  const pendingTasks = totalTasks - completedTasks;

  const filteredTasks = tasks.filter(task => {
    if (currentFilter === 'pending') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  const renderContent = () => {
    switch (activeTab) {
      case 'analytics':
        return <Dashboard tasks={tasks} />;
      case 'calendar':
        return <Calendar tasks={tasks} />;
      default:
        return (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <TaskForm onAddTask={addTask} />
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-float border border-slate-100">
              <FilterBar 
                currentFilter={currentFilter}
                onFilterChange={setCurrentFilter}
                totalTasks={totalTasks}
                pendingTasks={pendingTasks}
                completedTasks={completedTasks}
              />
              
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  <span className="ml-3 text-slate-500 font-medium">Carregando tarefas...</span>
                </div>
              ) : (
                <TaskList 
                  tasks={filteredTasks}
                  onToggle={toggleTaskCompletion}
                  onDelete={deleteTask}
                />
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />

      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight">
            Olá, {session.user.email.split('@')[0]}
          </h1>
          <p className="text-slate-500 mt-2 text-lg">
            {pendingTasks > 0 
              ? `Você tem ${pendingTasks} ${pendingTasks === 1 ? 'tarefa pendente' : 'tarefas pendentes'} para hoje.`
              : "Tudo em dia por aqui! Aproveite seu tempo livre."
            }
          </p>
        </div>

        {renderContent()}
      </main>
    </div>
  );
}

export default App;
