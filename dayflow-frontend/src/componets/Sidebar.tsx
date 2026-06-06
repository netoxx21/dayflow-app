

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, onLogout }: SidebarProps) {
  // Itens do menu exatamente iguais ao seu print
  const menuItems = [
    { id: 'tasks', label: 'Tarefas', icon: '✏️' },
    { id: 'completed', label: 'Concluidas', icon: '✔️' },
    { id: 'profile', label: 'Perfil', icon: '👤' },
  ];

  return (
    <div className="w-full md:w-64 min-h-screen bg-gradient-to-b from-[#63d3f4] via-[#2581ce] to-[#0b47a8] text-black flex flex-col justify-between p-6 select-none shadow-xl">
      <div>
        {/* Título Principal */}
        <h1 className="text-4xl font-black text-slate-950 tracking-tight text-center mt-4 mb-6 drop-shadow-sm">
          DayFlow
        </h1>

        {/* Bloco de Boas-vindas com o Avatar */}
        <div className="flex items-center space-x-3 mb-10 px-2">
          <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center border-2 border-gray-300 shadow-sm flex-shrink-0">
            <svg className="w-8 h-8 text-gray-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold text-white leading-tight drop-shadow">Ola usuario,</span>
            <span className="text-xl font-bold text-white leading-tight drop-shadow">bem vindo</span>
          </div>
        </div>

        {/* Menu de Navegação */}
        <nav className="space-y-5 px-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-4 bg-transparent border-none text-left cursor-pointer group focus:outline-none`}
            >
              {/* O círculo branco com o ícone dentro */}
              <div className={`w-10 h-10 rounded-full bg-white flex items-center justify-center shadow transition-all ${
                activeTab === item.id ? 'ring-4 ring-white/40 scale-105' : 'group-hover:scale-105'
              }`}>
                <span className="text-lg text-black">{item.icon}</span>
              </div>
              
              {/* Texto com peso destacado igual ao print */}
              <span className={`text-2xl font-semibold text-slate-950 transition-all ${
                activeTab === item.id ? 'underline decoration-2 underline-offset-4' : 'hover:text-slate-800'
              }`}>
                {item.label}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Botão de Sair no Rodapé */}
      <button
        onClick={onLogout}
        className="flex items-center space-x-4 bg-transparent border-none cursor-pointer p-2 mb-4 group focus:outline-none"
      >
        <div className="text-3xl text-slate-950 group-hover:translate-x-1 transition-transform">
          📥
        </div>
        <span className="text-2xl font-semibold text-slate-950">
          Sair
        </span>
      </button>
    </div>
  );
}