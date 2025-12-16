// src/services/sessionService.ts
// ⚠️ ESTE É UM SERVIÇO DO FRONTEND (não do Electron)

interface SessionData {
  token: string;
  user: any;
}

const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

export class SessionService {
  /**
   * Salva a sessão no localStorage
   */
  static saveSession(data: SessionData): void {
    try {
      localStorage.setItem(TOKEN_KEY, data.token);
      localStorage.setItem(USER_KEY, JSON.stringify(data.user));
      console.log('✅ SessionService: Sessão salva no localStorage');
    } catch (error) {
      console.error('❌ SessionService: Erro ao salvar sessão:', error);
    }
  }

  /**
   * Obtém o token salvo
   */
  static getToken(): string | null {
    try {
      const token = localStorage.getItem(TOKEN_KEY);
      console.log('🔍 SessionService: Token obtido:', token ? 'Sim' : 'Não');
      return token;
    } catch (error) {
      console.error('❌ SessionService: Erro ao obter token:', error);
      return null;
    }
  }

  /**
   * Obtém os dados do usuário salvos
   */
  static getUser(): any | null {
    try {
      const userJson = localStorage.getItem(USER_KEY);
      if (!userJson) return null;
      
      const user = JSON.parse(userJson);
      console.log('🔍 SessionService: Usuário obtido:', user ? 'Sim' : 'Não');
      return user;
    } catch (error) {
      console.error('❌ SessionService: Erro ao obter usuário:', error);
      return null;
    }
  }

  /**
   * Limpa toda a sessão
   */
  static clearSession(): void {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      console.log('✅ SessionService: Sessão limpa');
    } catch (error) {
      console.error('❌ SessionService: Erro ao limpar sessão:', error);
    }
  }

  /**
   * Verifica se existe uma sessão salva
   */
  static hasSession(): boolean {
    const token = this.getToken();
    const user = this.getUser();
    return !!(token && user);
  }
}