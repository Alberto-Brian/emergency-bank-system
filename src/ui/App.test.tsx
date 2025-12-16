// src/ui/App.tsx - TESTE PASSO A PASSO

import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { PrivateRoute } from './components/PrivateRoute';

// STEP 1: Importações diretas (não lazy)
import LoginPage from './pages/Login';
import DashboardPage from './pages/Dashboard';

// ========================================
// ESCOLHA O MODO DE TESTE AQUI:
// ========================================
const TEST_MODE = 'FULL'; // Opções: 'ROUTER_ONLY' | 'WITH_AUTH' | 'FULL'

function App() {
  useEffect(() => {
    console.log('🚀 App: Component mounted');
    console.log('🚀 App: Test mode =', TEST_MODE);
    
    if (window.Main) {
      window.Main.removeLoading();
      console.log('✅ App: Loading screen removed');
    }
  }, []);

  // ========================================
  // MODO 1: APENAS ROUTER (SEM AUTH)
  // ========================================
  if (TEST_MODE === 'ROUTER_ONLY') {
    console.log('📍 Mode: ROUTER_ONLY');
    
    return (
      <HashRouter>
        <Routes>
          <Route path="/" element={
            <div style={{ padding: '20px', color: 'white' }}>
              <h1>✅ Router funcionando!</h1>
              <p>Se você vê isso, o HashRouter está OK</p>
            </div>
          } />
          <Route path="/test" element={
            <div style={{ padding: '20px', color: 'white' }}>
              <h1>✅ Rota /test funcionando!</h1>
            </div>
          } />
        </Routes>
      </HashRouter>
    );
  }

  // ========================================
  // MODO 2: ROUTER + AUTH (SEM PÁGINAS REAIS)
  // ========================================
  if (TEST_MODE === 'WITH_AUTH') {
    console.log('📍 Mode: WITH_AUTH');
    
    return (
      <AuthProvider>
        <HashRouter>
          <Routes>
            <Route path="/" element={
              <div style={{ padding: '20px', color: 'white' }}>
                <h1>✅ Router + Auth funcionando!</h1>
                <p>Se você vê isso, AuthContext está OK</p>
              </div>
            } />
          </Routes>
        </HashRouter>
      </AuthProvider>
    );
  }

  // ========================================
  // MODO 3: COMPLETO (TODAS AS FEATURES)
  // ========================================
  console.log('📍 Mode: FULL');
  
  return (
    <AuthProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <DashboardPage />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </HashRouter>
    </AuthProvider>
  );
}

export default App;