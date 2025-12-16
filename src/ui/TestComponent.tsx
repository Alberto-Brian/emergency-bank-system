// src/ui/TestComponent.tsx
import React, { useEffect } from 'react';

/**
 * Componente de teste MINIMALISTA para verificar se o problema é com o Router
 * Use este componente PRIMEIRO para testar se o app carrega
 */
function TestComponent() {
  useEffect(() => {
    console.log('✅ TestComponent mounted successfully!');
    
    if (window.Main) {
      window.Main.removeLoading();
    }

    // Testa se todos os contextos estão disponíveis
    console.log('📦 Available globals:', {
      Main: !!window.Main,
      electronAPI: !!window.electronAPI,
      ipcRenderer: !!window.ipcRenderer
    });
  }, []);

  return (
    <div style={{ 
      padding: '20px', 
      fontFamily: 'Arial',
      backgroundColor: '#282c34',
      color: 'white',
      minHeight: '100vh'
    }}>
      <h1>🎉 Electron + React está funcionando!</h1>
      
      <div style={{ marginTop: '20px' }}>
        <h2>Teste de funcionalidades:</h2>
        <ul>
          <li>✅ React renderizando</li>
          <li>✅ Electron APIs disponíveis</li>
          <li>✅ Window carregada</li>
        </ul>
      </div>

      <div style={{ marginTop: '20px', padding: '10px', backgroundColor: '#1e2127', borderRadius: '5px' }}>
        <h3>Próximos passos:</h3>
        <ol>
          <li>Se isso funcionar, o problema NÃO é com Electron/React</li>
          <li>O problema está com React Router ou AuthContext</li>
          <li>Teste adicionando HashRouter gradualmente</li>
        </ol>
      </div>

      <button 
        onClick={() => {
          console.log('Button clicked!');
          alert('Electron está funcionando perfeitamente! ✅');
        }}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          fontSize: '16px',
          cursor: 'pointer',
          backgroundColor: '#61dafb',
          border: 'none',
          borderRadius: '5px'
        }}
      >
        Clique para testar
      </button>
    </div>
  );
}

export default TestComponent;