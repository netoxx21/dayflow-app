import React, { createContext, useState, useContext, useEffect } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

// URL ajustada para bater exatamente com o @RequestMapping("/api/auth") do seu Java
const API_URL = 'http://localhost:8080/api/auth'; 

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Recupera o usuário salvo no navegador caso a página seja atualizada (F5)
    const storedUser = localStorage.getItem('@DayFlow:user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) throw new Error('Credenciais inválidas');

      // CORREÇÃO CRÍTICA: Lê a resposta como texto puro (.text())
      // Isso impede que o JavaScript tente parsear a frase "Login realizado com sucesso..." como JSON
      const message = await response.text();
      console.log("Resposta do servidor Java:", message);

      // Cria o objeto do usuário localmente para liberar o acesso à Dashboard no Frontend
      const loggedUser: User = {
        id: 1, // ID temporário para manter o vínculo funcional com as tarefas
        name: email.split('@')[0], // Gera um nome com base no email (ex: neto)
        email: email
      };

      setUser(loggedUser);
      localStorage.setItem('@DayFlow:user', JSON.stringify(loggedUser));
      return true;
    } catch (error) {
      console.error('Erro no login:', error);
      alert('Falha no login. Verifique seu e-mail e senha.');
      return false;
    }
  };

  const register = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      // Envia os campos mapeados perfeitamente com o seu UserRegisterDTO do Java
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });

      if (!response.ok) throw new Error('Erro ao cadastrar');

      alert('Cadastro realizado com sucesso! Faça seu login.');
      return true;
    } catch (error) {
      console.error('Erro no cadastro:', error);
      alert('Falha no cadastro. E-mail já pode estar em uso.');
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('@DayFlow:user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);