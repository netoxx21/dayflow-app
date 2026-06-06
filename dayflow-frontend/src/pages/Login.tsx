import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Login() {
  const { login, register } = useAuth(); // Puxa as funções do Java
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Função disparada ao enviar o formulário
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
   if (isLogin) {
      await login(email, password);
    } else {
      const success = await register(name, email, password);
      if (success) {
        setIsLogin(true); // Joga o usuário de volta para a tela de login
      }
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row select-none">
      
      {/* LADO ESQUERDO: Identidade Visual (DayFlow) */}
      <div className="w-full md:w-1/2 bg-gradient-to-tr from-blue-700 via-blue-500 to-cyan-400 flex flex-col justify-center items-center p-8 text-white">
        <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-6 drop-shadow-md">
          DayFlow
        </h1>
        <p className="text-xl md:text-3xl font-medium text-center max-w-sm leading-relaxed drop-shadow-sm">
          Organize sua rotina e dobre sua produtividade
        </p>
      </div>

      {/* LADO DIREITO: Container do Formulário Dinâmico */}
      <div className="w-full md:w-1/2 bg-white flex justify-center items-center p-8">
        
        {/* Caixa do Formulário Azul (Baseada nos seus desenhos) */}
        <div className="w-full max-w-sm bg-[#4182cb] rounded-none p-8 shadow-2xl flex flex-col items-center transition-all duration-300">
          
          {isLogin ? (
            /* ================= FORMULÁRIO DE LOGIN (1.png) ================= */
            <>
              {/* Ícone de Usuário */}
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-inner">
                <svg className="w-12 h-12 text-[#4182cb]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>

              <form onSubmit={handleSubmit} className="w-full space-y-4">
                <input
                  type="email"
                  placeholder="Usuario (Email)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#e2e8f0] border-none text-gray-800 placeholder-gray-500 font-medium focus:outline-none focus:ring-2 focus:ring-blue-300"
                  required
                />
                <input
                  type="password"
                  placeholder="Senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#e2e8f0] border-none text-gray-800 placeholder-gray-500 font-medium focus:outline-none focus:ring-2 focus:ring-blue-300"
                  required
                />
                <div className="flex justify-center pt-2">
                  <button
                    type="submit"
                    className="px-10 py-1.5 bg-white text-[#4182cb] font-bold rounded-full shadow-md hover:bg-gray-100 transition-all text-lg border border-gray-200"
                  >
                    Login
                  </button>
                </div>
              </form>

              {/* Botão de Alternância */}
              <button
                onClick={() => setIsLogin(false)}
                className="mt-6 text-sm text-blue-100 hover:underline transition-all bg-transparent border-none cursor-pointer"
              >
                Ainda não tem conta? Cadastre-se aqui
              </button>
            </>
          ) : (
            /* ================= FORMULÁRIO DE CADASTRO (2.png) ================= */
            <>
              <h2 className="text-white text-3xl font-bold mb-6 tracking-wide">
                Cadastre-se
              </h2>

              <form onSubmit={handleSubmit} className="w-full space-y-4">
                <input
                  type="text"
                  placeholder="Nome"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#e2e8f0] border-none text-gray-800 placeholder-gray-500 font-medium focus:outline-none focus:ring-2 focus:ring-blue-300"
                  required
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#e2e8f0] border-none text-gray-800 placeholder-gray-500 font-medium focus:outline-none focus:ring-2 focus:ring-blue-300"
                  required
                />
                <input
                  type="password"
                  placeholder="Senha"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#e2e8f0] border-none text-gray-800 placeholder-gray-500 font-medium focus:outline-none focus:ring-2 focus:ring-blue-300"
                  required
                />
                <div className="flex justify-center pt-2">
                  <button
                    type="submit"
                    className="px-8 py-1.5 bg-white text-[#4182cb] font-bold rounded-full shadow-md hover:bg-gray-100 transition-all text-lg border border-gray-200"
                  >
                    Cadastro
                  </button>
                </div>
              </form>

              {/* Botão de Alternância */}
              <button
                onClick={() => setIsLogin(true)}
                className="mt-6 text-sm text-blue-100 hover:underline transition-all bg-transparent border-none cursor-pointer"
              >
                Já tem uma conta? Faça Login
              </button>
            </>
          )}

        </div>
      </div>
    </div>
  );
}