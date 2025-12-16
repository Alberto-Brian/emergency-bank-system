// src/types/electron.d.ts (crie este arquivo)
interface ElectronAPI {
  login: (email: string, password: string, rememberMe?: boolean) => Promise<any>;
  logout: (token: string) => Promise<any>;
  validateSession: (token: string) => Promise<any>;
  getCurrentUser: (token: string) => Promise<any>;
  createUser: (userData: any) => Promise<any>;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
    Main: any; // suas APIs existentes
    ipcRenderer: any;
  }
}

export {}