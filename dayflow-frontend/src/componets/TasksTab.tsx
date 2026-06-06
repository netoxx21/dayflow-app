import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

interface Task {
    id: number;
    title: string;
    description: string;
    completed: boolean;
}

const API_URL = 'http://localhost:8080/api/tasks';

export default function TasksTab() {
    const { user } = useAuth();
    const [showForm, setShowForm] = useState(false);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [tasks, setTasks] = useState<Task[]>([]);

    // Busca as tarefas vinculadas ao usuário ativo.
    const fetchTasks = async () => {
        if (!user || !user.id) return;
        try {
            const response = await fetch(`${API_URL}/user/${user.id}`);
            if (response.ok) {
                const data: Task[] = await response.json();

                // Exibe apenas as tarefas ainda pendentes na interface.
                const pendingTasks = data.filter(task => task.completed === false);

                setTasks(pendingTasks);
            }
        } catch (error) {
            console.error('Erro ao buscar tarefas:', error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [user]);

    // Cria uma nova tarefa e atualiza a lista após o envio.
    const handleCreateTask = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !user) return;

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    title: title,
                    description: description,
                    userId: user.id // Vincula com o ID real do usuário logado
                }),
            });

            if (response.ok) {
                fetchTasks(); // Atualiza a lista com a nova tarefa.
                setTitle('');
                setDescription('');
                setShowForm(false);
            }
        } catch (error) {
            console.error('Erro ao criar tarefa:', error);
        }
    };

    // Marca a tarefa como concluída e remove o item pendente da tela.
    const handleCompleteTask = async (id: number) => {
        try {
            const response = await fetch(`${API_URL}/${id}/complete`, {
                method: 'PUT',
            });
            if (response.ok) {
                // Remove a tarefa concluída da lista local.
                setTasks(tasks.filter(task => task.id !== id));
            }
        } catch (error) {
            console.error('Erro ao concluir tarefa:', error);
        }
    };

    // Exclui a tarefa diretamente após a confirmação do usuário.
    const handleDeleteTask = async (id: number) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                setTasks(tasks.filter(task => task.id !== id));
            }
        } catch (error) {
            console.error('Erro ao deletar tarefa:', error);
        }
    };


    return (
        <div className="space-y-6 max-w-4xl">
            <div>
                <h1 className="text-3xl font-bold text-slate-900">Minhas Tarefas</h1>
                <p className="text-slate-500">Organize as atividades da sua rotina diária.</p>
            </div>

            {/* Lista principal das tarefas pendentes. */}
            <div className="space-y-3">
                {tasks.length === 0 ? (
                    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 text-center text-slate-400 font-medium">
                        Nenhuma tarefa pendente para hoje! 🎉
                    </div>
                ) : (
                    tasks.map((task) => (
                        <div
                            key={task.id}
                            className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex justify-between items-center hover:shadow-md transition-shadow"
                        >
                            <div className="space-y-1">
                                <h3 className="text-lg font-bold text-slate-800">{task.title}</h3>
                                <p className="text-sm text-slate-500">{task.description}</p>
                            </div>

                            <div className="flex items-center space-x-2">
                                <button
                                    onClick={() => handleCompleteTask(task.id)}
                                    className="p-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-lg transition-colors border-none cursor-pointer"
                                    title="Concluir Tarefa"
                                >
                                    ✔️
                                </button>
                                <button
                                    onClick={() => handleDeleteTask(task.id)}
                                    className="p-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors border-none cursor-pointer"
                                    title="Excluir Tarefa"
                                >
                                    🗑️
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Alterna entre o botão de adicionar e o formulário de criação. */}
            {!showForm ? (
                <div className="flex justify-center pt-2">
                    <button
                        onClick={() => setShowForm(true)}
                        className="w-14 h-14 bg-[#4182cb] hover:bg-blue-600 text-white text-3xl font-bold rounded-full flex items-center justify-center shadow-lg hover:scale-105 transition-all border-none cursor-pointer"
                    >
                        +
                    </button>
                </div>
            ) : (
                <div className="bg-[#4182cb] p-6 rounded-xl shadow-lg border border-blue-400 max-w-lg mx-auto space-y-4">
                    <div className="flex justify-between items-center text-white">
                        <h3 className="text-xl font-bold">Nova Tarefa</h3>
                        <button
                            onClick={() => setShowForm(false)}
                            className="text-white hover:text-blue-200 bg-transparent border-none text-xl font-bold cursor-pointer"
                        >
                            ✕
                        </button>
                    </div>

                    <form onSubmit={handleCreateTask} className="space-y-4">
                        <div>
                            <input
                                type="text"
                                placeholder="Título da tarefa"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full px-4 py-2.5 bg-[#e2e8f0] border-none text-gray-800 placeholder-gray-500 font-medium rounded-lg focus:outline-none"
                                required
                            />
                        </div>
                        <div>
                            <textarea
                                placeholder="Descrição (Opcional)"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={3}
                                className="w-full px-4 py-2.5 bg-[#e2e8f0] border-none text-gray-800 placeholder-gray-500 font-medium rounded-lg focus:outline-none resize-none"
                            />
                        </div>

                        <div className="flex justify-end space-x-3 pt-2">
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg border-none cursor-pointer"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-2 bg-white text-[#4182cb] font-bold rounded-lg shadow-md hover:bg-gray-100 border border-gray-200 cursor-pointer"
                            >
                                Salvar Tarefa
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}