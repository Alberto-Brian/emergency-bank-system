import { IAuthCurrentUser, IAuthLoginResponse, IAuthSessionData } from "../dtos/Auth";
import { IUserCustom } from "../dtos/User";

export interface IAuthRepository {
    login: (email: string, password: string, user: IUserCustom, rememberMe: boolean) => Promise<IAuthLoginResponse>
    logout: (token: string) => Promise<void> 
    validateSession: (token: string) => Promise<IAuthSessionData | null>
    logoutAll: (userId: string) => Promise<void>
    cleanExpiredSessions: (userId?: string) => Promise<void>
    getCurrentUser: (token: string) => Promise<IAuthCurrentUser | null>
} 

