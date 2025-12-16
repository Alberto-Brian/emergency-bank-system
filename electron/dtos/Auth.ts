export interface IAuthLoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean; // para decidir tempo de expiração
}

export interface IAuthLoginResponse {
  user: {
    id: string;
    username: string;
    email: string;
    avatar: string | null;
  };
  token: string;
  expires_at: Date;
}

export interface IAuthSessionData {
  id_user: string;
  token: string;
  expires_at: Date;
}

export interface IAuthCurrentUser {
  id: string;
  username: string;
  email: string;
  avatar: string | null;
  gender: string | null;
  status: boolean;
  created_at: Date;
}