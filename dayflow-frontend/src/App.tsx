import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';

function MainApp() {
  const { user, logout, loading } = useAuth();

  // Exibe a tela de carregamento enquanto a sessão é validada.
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white font-bold text-xl">
        Carregando DayFlow...
      </div>
    );
  }

  // Direciona o usuário para o painel principal ou para a tela de login.
  return user ? <Dashboard onLogout={logout} /> : <Login />;
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}