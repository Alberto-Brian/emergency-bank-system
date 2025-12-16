// import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
// import { SessionService } from '@/services/sessionService';
// import { 
//   LoginAuthFactory,
//   LogoutAuthFactory,
//   ValidateSessionAuthFactory,
//   GetCurrentUserAuthFactory
// } from '@/usecases/Auth';
// import { IAuthLoginResponse } from '@/dtos/Auth';
// import { IAuthCurrentUser } from '@/dtos/Auth';

// interface AuthContextData {
//   user: IAuthCurrentUser | null;
//   token: string | null;
//   isAuthenticated: boolean;
//   isLoading: boolean;
//   login: (email: string, password: string, rememberMe?: boolean) => Promise<void>;
//   logout: () => Promise<void>;
// }

// // Inicializa o contexto com undefined e usa type assertion
// const AuthContext = createContext<AuthContextData | undefined>(undefined);

// interface AuthProviderProps {
//   children: ReactNode;
// }

// export function AuthProvider({ children }: AuthProviderProps) {
//   const [user, setUser] = useState<IAuthCurrentUser | null>(null);
//   const [token, setToken] = useState<string | null>(null);
//   const [isLoading, setIsLoading] = useState(true);

//   // Verifica sessão ao iniciar
//   useEffect(() => {
//     checkSession();
//   }, []);

//   async function checkSession() {
//     setIsLoading(true);
//     try {
//       const savedToken = SessionService.getToken();
      
//       if (savedToken) {
//         // Valida sessão no backend
//         const validateSessionController = ValidateSessionAuthFactory();
//         const session = await validateSessionController.handle(savedToken);
        
//         if (session) {
//           setToken(savedToken);
          
//           // Busca dados do usuário
//           const getCurrentUserController = GetCurrentUserAuthFactory();
//           const currentUser = await getCurrentUserController.handle(savedToken);
          
//           if (currentUser) {
//             setUser(currentUser);
//           } else {
//             SessionService.clearSession();
//             setToken(null);
//           }
//         } else {
//           SessionService.clearSession();
//         }
//       }
//     } catch (error) {
//       console.error('Erro ao verificar sessão:', error);
//       SessionService.clearSession();
//       setToken(null);
//       setUser(null);
//     } finally {
//       setIsLoading(false);
//     }
//   }

//   async function login(email: string, password: string, rememberMe: boolean = false) {
//     try {
//       const loginController = LoginAuthFactory();
//       const result = await loginController.handle({ email, password, rememberMe });

//       // Verifica se o resultado é um erro
//       if (!result || 'message' in result) {
//         throw new Error(result?.message || 'Erro ao fazer login');
//       }

//       // Salva sessão localmente
//       SessionService.saveSession(result as IAuthLoginResponse);
//       setToken(result.token);
//       setUser(result.user as IAuthCurrentUser);
//     } catch (error: any) {
//       console.error('Erro no login:', error);
//       throw new Error(error.message || 'Falha ao fazer login');
//     }
//   }

//   async function logout() {
//     try {
//       const currentToken = SessionService.getToken();
//       if (currentToken) {
//         const logoutController = LogoutAuthFactory();
//         await logoutController.handle(currentToken);
//       }
//     } catch (error) {
//       console.error('Erro ao fazer logout:', error);
//     } finally {
//       SessionService.clearSession();
//       setToken(null);
//       setUser(null);
//     }
//   }

//   const contextValue: AuthContextData = {
//     user,
//     token,
//     isAuthenticated: !!token && !!user,
//     isLoading,
//     login,
//     logout,
//   };

//   return (
//     <AuthContext.Provider value={contextValue}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// // Hook personalizado com verificação de contexto
// export function useAuth(): AuthContextData {
//   const context = useContext(AuthContext);
  
//   if (context === undefined) {
//     throw new Error('useAuth deve ser usado dentro de um AuthProvider');
//   }
  
//   return context;
// }