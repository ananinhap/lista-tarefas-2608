import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export function useTasks(userId) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchTasks = useCallback(async () => {
    if (!userId) return;
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data) {
        const mappedTasks = data.map(task => ({
          id: task.id,
          title: task.title,
          category: task.category,
          priority: task.priority,
          dueDate: task.due_date,
          completed: task.completed,
          createdAt: task.created_at
        }));
        setTasks(mappedTasks);
      }
    } catch (error) {
      console.error('Erro ao buscar tarefas:', error.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const addTask = async (newTask) => {
    if (!userId) return;
    try {
      const { data, error } = await supabase
        .from('tasks')
        .insert([{
          title: newTask.title,
          category: newTask.category,
          priority: newTask.priority,
          due_date: newTask.dueDate || null,
          completed: false,
          user_id: userId // Garantindo a associação com o usuário
        }])
        .select();

      if (error) throw error;

      if (data && data[0]) {
        const addedTask = {
          id: data[0].id,
          title: data[0].title,
          category: data[0].category,
          priority: data[0].priority,
          dueDate: data[0].due_date,
          completed: data[0].completed,
          createdAt: data[0].created_at
        };
        setTasks(prevTasks => [addedTask, ...prevTasks]);
      }
    } catch (error) {
      console.error('Erro ao adicionar tarefa:', error.message);
    }
  };

  const toggleTaskCompletion = async (taskId) => {
    try {
      const taskToToggle = tasks.find(t => t.id === taskId);
      if (!taskToToggle) return;

      const { error } = await supabase
        .from('tasks')
        .update({ completed: !taskToToggle.completed })
        .eq('id', taskId);

      if (error) throw error;

      setTasks(prevTasks => 
        prevTasks.map(task => 
          task.id === taskId ? { ...task, completed: !task.completed } : task
        )
      );
    } catch (error) {
      console.error('Erro ao alternar status da tarefa:', error.message);
    }
  };

  const deleteTask = async (taskId) => {
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId);

      if (error) throw error;

      setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
    } catch (error) {
      console.error('Erro ao excluir tarefa:', error.message);
    }
  };

  return {
    tasks,
    loading,
    addTask,
    toggleTaskCompletion,
    deleteTask
  };
}
