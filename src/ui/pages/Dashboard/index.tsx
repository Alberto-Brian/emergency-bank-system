// src/ui/pages/Dashboard/index.tsx
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import AppBar from '@/ui/components/Layouts/AppBar';
import SwitchDarkMode from '@/ui/components/Generic/SwitchDarkMode';
import SelectLanguage from '@/ui/components/Generic/SelectLanguage';

export default function DashboardPage() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  };

  return (
    <div className="flex flex-col h-screen">
      {/* AppBar se estiver no Electron */}
      {window.Main && (
        <div className="flex-none">
          <AppBar />
        </div>
      )}

      {/* Header */}
      <div className="flex-none bg-white dark:bg-gray-800 shadow">
        <div className="ml-4 mr-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
              Gestão de Bancos de Urgência
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            <SwitchDarkMode />
            <SelectLanguage />
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700 
                       focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500
                       dark:bg-red-500 dark:hover:bg-red-600"
            >
              Sair
            </button>
          </div>
        </div>
      </div>

      {/* Conteúdo Principal */}
      <div className="flex-1 overflow-auto bg-gray-100 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-8">
          {/* Card de Boas-vindas */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Bem-vindo, {user?.username}!
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Email: {user?.email}
            </p>
          </div>

          {/* Grid de Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card Exemplo 1 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Pacientes
                </h3>
                <span className="text-3xl">🏥</span>
              </div>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                0
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Total de pacientes cadastrados
              </p>
            </div>

            {/* Card Exemplo 2 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Atendimentos
                </h3>
                <span className="text-3xl">📋</span>
              </div>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
                0
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Atendimentos hoje
              </p>
            </div>

            {/* Card Exemplo 3 */}
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Urgências
                </h3>
                <span className="text-3xl">🚨</span>
              </div>
              <p className="text-3xl font-bold text-red-600 dark:text-red-400 mb-2">
                0
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Casos urgentes ativos
              </p>
            </div>
          </div>

          {/* Tabela Exemplo */}
          <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Últimos Atendimentos
              </h3>
            </div>
            <div className="p-6">
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                Nenhum atendimento registrado ainda
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}