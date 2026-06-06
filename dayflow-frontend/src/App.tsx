import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function MainApp() {
  const { user, logout, loading } = useAuth();

  // Tela de carregamento enquanto verifica o localStorage ao abrir a página
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white font-bold text-xl">
        Carregando DayFlow...
      </div>
    );
  }

  // Se o usuário existir no contexto (estiver logado), mostra o Dashboard, senão barra no Login
  return user ? <Dashboard onLogout={logout} /> : <Login />;
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}