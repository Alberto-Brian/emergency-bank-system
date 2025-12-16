// src/ui/App.tsx
import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { PrivateRoute } from './components/PrivateRoute';

// Pages
import LoginPage from './pages/Login';
import DashboardPage from './pages/Dashboard';

function App() {
  useEffect(() => {
    // Remove a tela de loading do Electron após o app carregar
    if (window.Main) {
      window.Main.removeLoading();
    }
  }, []);

  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          {/* Rota raiz redireciona para dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Rota de Login (pública) */}
          <Route path="/login" element={<LoginPage />} />

          {/* Rota de Dashboard (protegida) */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <DashboardPage />
              </PrivateRoute>
            }
          />

          {/* Rota 404 */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
}

export default App;