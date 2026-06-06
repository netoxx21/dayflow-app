import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext'; // Importado para pegar os dados do usuário logado
import Sidebar from '../componets/Sidebar';
import TasksTab from '../componets/TasksTab';
import CompletedTasksTab from '../componets/CompletedTasksTab';

interface DashboardProps {
  onLogout: () => void;
}

export default function Dashboard({ onLogout }: DashboardProps) {
  const { user } = useAuth(); // Puxa as informações dinâmicas do usuário (id, name, email)
  const [activeTab, setActiveTab] = useState('tasks');

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-slate-50 text-slate-800">
      
      {/* Sidebar customizada do DayFlow */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={onLogout} />

      {/* Conteúdo Dinâmico */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto">
        
        {/* 1. ABA TAREFAS */}
        {activeTab === 'tasks' && (
          <TasksTab />
        )}

        {/* 2. ABA CONCLUIDAS (CORRIGIDO: Agora renderiza o componente fluido conectado ao banco) */}
        {activeTab === 'completed' && (
          <CompletedTasksTab />
        )}

        {/* 3. ABA PERFIL (CORRIGIDO: Dados dinâmicos do banco em vez de texto fixo) */}
        {activeTab === 'profile' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Perfil do Usuário</h1>
              <p className="text-slate-500">Gerencie as informações da sua conta DayFlow.</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 max-w-md space-y-2">
              <p className="text-slate-600 font-medium capitalize">
                <span className="font-bold text-slate-400 mr-1">Nome:</span> 
                {user?.name || 'Usuário'}
              </p>
              <p className="text-slate-600 font-medium">
                <span className="font-bold text-slate-400 mr-1">E-mail:</span> 
                {user?.email || 'usuario@excelent.com'}
              </p>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}