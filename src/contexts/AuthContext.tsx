// src/contexts/AuthContext.tsx - VERSÃO CORRIGIDA
import * as React from 'react';
import { SessionService } from '../services/sessionService'; // ⚠️ AGORA DO FRONTEND!

interface User {
  id: string;
  username: string;
  email: string;
  avatar: string | null;
  phone?: string | null;
  gender?: string | null;
  address?: string | null;
  birthdate?: Date | null;
  status: boolean;
  created_at: Date;
}

interface AuthContextData {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, rememberMe?: boolean) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = React.createContext<AuthContextData | undefined>(undefined);

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider(props: AuthProviderProps) {
  const [user, setUser] = React.useState<User | null>(null);
  const [token, setToken] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    console.log('🔍 AuthProvider: Iniciando verificação de sessão...');
    checkSession();
  }, []);

  async function checkSession() {
    setIsLoading(true);
    try {
      const savedToken = SessionService.getToken();
      console.log('🔍 AuthProvider: Token salvo:', savedToken ? 'Sim' : 'Não');
      
      if (!savedToken) {
        console.log('⚠️ AuthProvider: Nenhum token salvo');
        setIsLoading(false);
        return;
      }

      if (!window.electronAPI) {
        console.error('❌ AuthProvider: electronAPI não disponível!');
        SessionService.clearSession();
        setIsLoading(false);
        return;
      }

      console.log('🔍 AuthProvider: Validando sessão via IPC...');
      
      // Valida sessão via IPC
      const sessionResult = await window.electronAPI.validateSession(savedToken);
      console.log('🔍 AuthProvider: Resultado validação:', sessionResult);
      
      if (sessionResult.success && sessionResult.data) {
        setToken(savedToken);
        
        // Busca dados do usuário via IPC
        const userResult = await window.electronAPI.getCurrentUser(savedToken);
        console.log('🔍 AuthProvider: Resultado usuário:', userResult);
        
        if (userResult.success && userResult.data) {
          setUser(userResult.data);
          console.log('✅ AuthProvider: Sessão restaurada com sucesso');
        } else {
          console.log('⚠️ AuthProvider: Usuário não encontrado, limpando sessão');
          SessionService.clearSession();
          setToken(null);
        }
      } else {
        console.log('⚠️ AuthProvider: Sessão inválida, limpando');
        SessionService.clearSession();
      }
    } catch (error) {
      console.error('❌ AuthProvider: Erro ao verificar sessão:', error);
      SessionService.clearSession();
      setToken(null);
      setUser(null);
    } finally {
      console.log('✅ AuthProvider: Verificação concluída, setando isLoading = false');
      setIsLoading(false);
    }
  }

  async function login(email: string, password: string, rememberMe: boolean = false) {
    console.log('🔍 AuthProvider: Tentando fazer login via IPC...');
    
    if (!window.electronAPI) {
      throw new Error('ElectronAPI não disponível');
    }

    try {
      const result = await window.electronAPI.login(email, password, rememberMe);
      console.log('🔍 AuthProvider: Resultado login:', result);
      
      if (!result.success) {
        throw new Error(result.error || 'Erro ao fazer login');
      }

      // Salva sessão
      SessionService.saveSession(result.data);
      setToken(result.data.token);
      setUser(result.data.user);
      
      console.log('✅ AuthProvider: Login realizado com sucesso');
    } catch (error: any) {
      console.error('❌ AuthProvider: Erro no login:', error);
      throw new Error(error.message || 'Falha ao fazer login');
    }
  }

  async function logout() {
    console.log('🚪 AuthProvider: Fazendo logout via IPC...');
    
    try {
      const currentToken = SessionService.getToken();
      
      if (currentToken && window.electronAPI) {
        await window.electronAPI.logout(currentToken);
      }
      
      SessionService.clearSession();
      setToken(null);
      setUser(null);
      
      console.log('✅ AuthProvider: Logout realizado');
    } catch (error) {
      console.error('❌ AuthProvider: Erro ao fazer logout:', error);
      // Limpa sessão mesmo se der erro
      SessionService.clearSession();
      setToken(null);
      setUser(null);
    }
  }

  // Mostra um loading enquanto verifica a sessão
  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        backgroundColor: '#282c34',
        color: 'white',
        fontSize: '18px'
      }}>
        <div>
          <div style={{ marginBottom: '10px' }}>🔍 Verificando autenticação...</div>
          <div style={{ fontSize: '14px', opacity: 0.7 }}>
            Aguarde um momento
          </div>
        </div>
      </div>
    );
  }

  console.log('📊 AuthProvider: Estado atual:', {
    hasUser: !!user,
    hasToken: !!token,
    isAuthenticated: !!token && !!user,
    isLoading,
  });

  const contextValue: AuthContextData = {
    user,
    token,
    isAuthenticated: !!token && !!user,
    isLoading,
    login,
    logout,
  };

  return React.createElement(
    AuthContext.Provider,
    { value: contextValue },
    props.children
  );
}

export function useAuth(): AuthContextData {
  const context = React.useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  
  return context;
}