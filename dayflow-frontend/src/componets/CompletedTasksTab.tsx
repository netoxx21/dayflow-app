import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
}

const API_URL = 'http://localhost:8080/api/tasks';

export default function CompletedTasksTab() {
  const { user } = useAuth();
  const [completedTasks, setCompletedTasks] = useState<Task[]>([]);

  const fetchCompletedTasks = async () => {
    if (!user || !user.id) return;
    try {
      const response = await fetch(`${API_URL}/user/${user.id}`);
      if (response.ok) {
        const data: Task[] = await response.json();
        // Filtra para exibir apenas o que está marcado como COMPLETO no Postgres
        const filtered = data.filter(task => task.completed === true);
        setCompletedTasks(filtered);
      }
    } catch (error) {
      console.error('Erro ao buscar tarefas concluídas:', error);
    }
  };

  useEffect(() => {
    fetchCompletedTasks();
  }, [user]);

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Tarefas Concluídas</h1>
        <p className="text-slate-500">Histórico de tudo o que você já finalizou no fluxo.</p>
      </div>

      <div className="space-y-3">
        {completedTasks.length === 0 ? (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-center text-slate-400 font-medium">
            Nenhuma tarefa finalizada por enquanto. Vá em frente e cumpra suas metas! 🚀
          </div>
        ) : (
          completedTasks.map((task) => (
            <div 
              key={task.id} 
              className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center opacity-75"
            >
              <div className="space-y-1line-through text-slate-400">
                <h3 className="text-lg font-bold line-through">{task.title}</h3>
                <p className="text-sm line-through">{task.description}</p>
              </div>
              <div className="flex items-center">
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold">
                  Concluída em 2026
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}