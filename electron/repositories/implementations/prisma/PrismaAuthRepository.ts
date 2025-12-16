import prisma from "../../../../electron/utils/prisma"
import { IAuthRepository } from "electron/repositories/IAuthRepository"
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../../../../src/core';
import { comparePassword } from '../../../../electron/utils/bcrypt';
import { IAuthCurrentUser, IAuthLoginResponse, IAuthSessionData } from '@/../electron/dtos/Auth';
import { IUserCustom } from "../../../../electron/dtos/User";  

export class PrismaAuthRepository implements IAuthRepository {
     // Login: valida credenciais e cria sessão
  async login(email: string, password: string, userCustom: IUserCustom, rememberMe: boolean = false): Promise<IAuthLoginResponse> {

    //  1. Busca usuário
    const user = await prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        username: true,
        email: true,
        password: true,
        avatar: true,
        status: true,
      }
    });

    if (!user) {
      throw new Error('Credenciais inválidas');
    }

    if (!user.status || !userCustom.status) {
      throw new Error('Usuário inactivo');
    }

    // 2. Valida senha
    const isPasswordValid = comparePassword(password, user.password);
    if (!isPasswordValid) {
      throw new Error('Credenciais inválidas');
    }

    // 3. Gera token JWT
    const expiresIn = rememberMe ? '30d' : '7d';
    const expires_at = new Date();
    expires_at.setDate(expires_at.getDate() + (rememberMe ? 30 : 7));

    const token = jwt.sign(
      { 
        id_user: user.id, 
        email: user.email 
      },
      JWT_SECRET ?? 'mysecret',
      { expiresIn }
    );

    // 4. Salva sessão no banco
    await prisma.session.create({
      data: {
        id_user: user.id,
        token,
        expires_at,
      }
    });

    // 5. Limpa sessões expiradas do usuário
    await this.cleanExpiredSessions(user.id);

    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
      },
      token,
      expires_at,
    };
  }

  // Valida se o token ainda é válido
  async validateSession(token: string): Promise<IAuthSessionData | null> {
    try {
      // 1. Verifica JWT
      jwt.verify(token, JWT_SECRET ?? 'mysecret') as any;

      // 2. Busca sessão no banco
      const session = await prisma.session.findUnique({
        where: { token },
        include: { user: true }
      });

      if (!session) {
        return null;
      }

      // 3. Verifica se expirou
      if (new Date() > session.expires_at) {
        await this.logout(token); // remove sessão expirada
        return null;
      }

      // 4. Verifica se usuário ainda está activo
      if (!session.user.status) {
        return null;
      }

      return {
        id_user: session.id_user,
        token: session.token,
        expires_at: session.expires_at,
      };
    } catch (error) {
      return null;
    }
  }

  // Logout: remove sessão
  async logout(token: string): Promise<void> {
    await prisma.session.delete({
      where: { token }
    });
  }

  // Limpa todas as sessões do usuário
  async logoutAll(id_user: string): Promise<void> {
    await prisma.session.deleteMany({
      where: { id_user }
    });
  }

  // Remove sessões expiradas (manutenção)
  async cleanExpiredSessions(id_user?: string): Promise<void> {
    await prisma.session.deleteMany({
      where: {
        ...(id_user && { id_user: id_user }),
        expires_at: { lt: new Date() }
      }
    });
  }

  // Busca usuário actual pela sessão
  async getCurrentUser(token: string): Promise<IAuthCurrentUser | null> {
    const session = await this.validateSession(token);
    
    if (!session) {
      return null;
    }

    const user = await prisma.user.findUnique({
      where: { id: session.id_user },
      select: {
        id: true,
        username: true,
        email: true,
        avatar: true,
        phone: true,
        gender: true,
        address: true,
        birthdate: true,
        status: true,
        created_at: true,
      }
    });

    return user;
  }
}