const { ipcMain } = require('electron');
const path = require('path');

// Registra ts-node para importar arquivos .ts
require('ts-node').register({
  transpileOnly: true,
  compilerOptions: {
    module: 'commonjs',
    esModuleInterop: true,
    allowSyntheticDefaultImports: true
  }
});

// Imports das factories
const { LoginAuthFactory } = require('./usecases/Auth/LoginAuth/LoginAuthFactory');
const { LogoutAuthFactory } = require('./usecases/Auth/LogoutAuth/LogoutAuthFactory');
const { ValidateSessionAuthFactory } = require('./usecases/Auth/ValidateSessionAuth/ValidateSessionAuthFactory');
const { GetCurrentUserAuthFactory } = require('./usecases/Auth/GetCurrentUserAuth/GetCurrentUserAuthFactory');
const { CreateUserFactory } = require('./usecases/User/CreateUser/CreateUserFactory');

function registerIpcHandlers() {
  console.log('🔌 Registrando IPC handlers...');
  console.log('📂 __dirname:', __dirname);

  // ==================== AUTH ====================
  
  ipcMain.handle('auth:login', async (event, { email, password, rememberMe }) => {
    try {
      console.log('🔐 IPC: Login requisitado para:', email);
      
      const loginController = LoginAuthFactory();
      const result = await loginController.handle({ email, password, rememberMe });
      
      console.log('✅ IPC: Login bem-sucedido');
      return { success: true, data: result };
    } catch (error) {
      console.error('❌ IPC: Erro no login:', error);
      console.error('Stack completo:', error.stack);
      return { success: false, error: error.message };
    }
  });

  ipcMain.handle('auth:logout', async (event, token) => {
    try {
      console.log('🚪 IPC: Logout requisitado');
      
      const logoutController = LogoutAuthFactory();
      await logoutController.handle(token);
      
      console.log('✅ IPC: Logout bem-sucedido');
      return { success: true };
    } catch (error) {
      console.error('❌ IPC: Erro no logout:', error.message);
      return { success: false, error: error.message };
    }
  });

  ipcMain.handle('auth:validate-session', async (event, token) => {
    try {
      console.log('🔍 IPC: Validando sessão...');
      
      const validateController = ValidateSessionAuthFactory();
      const result = await validateController.handle(token);
      
      console.log('✅ IPC: Sessão validada:', !!result);
      return { success: true, data: result };
    } catch (error) {
      console.error('❌ IPC: Erro ao validar sessão:', error.message);
      return { success: false, error: error.message };
    }
  });

  ipcMain.handle('auth:get-current-user', async (event, token) => {
    try {
      console.log('👤 IPC: Buscando usuário atual...');
      
      const getCurrentUserController = GetCurrentUserAuthFactory();
      const result = await getCurrentUserController.handle(token);
      
      console.log('✅ IPC: Usuário encontrado:', result?.username);
      return { success: true, data: result };
    } catch (error) {
      console.error('❌ IPC: Erro ao buscar usuário:', error.message);
      return { success: false, error: error.message };
    }
  });

  // ==================== USER ====================

  ipcMain.handle('user:create', async (event, userData) => {
    try {
      console.log('👤 IPC: Criando novo usuário:', userData.email);
      
      const createUserController = CreateUserFactory();
      const result = await createUserController.handle(userData);
      
      console.log('✅ IPC: Usuário criado com sucesso');
      return { success: true, data: result };
    } catch (error) {
      console.error('❌ IPC: Erro ao criar usuário:', error.message);
      console.error('Stack completo:', error.stack);
      return { success: false, error: error.message };
    }
  });

  console.log('✅ IPC handlers registrados com sucesso!');
}

module.exports = { registerIpcHandlers };