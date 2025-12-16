import { describe, it, expect, beforeEach } from 'vitest';
import { PrismaAuthRepository } from 'electron/repositories/implementations/prisma/PrismaAuthRepository';
import { PrismaUserRepository } from 'electron/repositories/implementations/prisma/PrismaUserRepository';
import prisma from '../../../../electron/utils/prisma';
import { userMock } from '../../../../electron/tests/mocks/user';
import { IUserCustom } from '../../../../electron/dtos/User';
// import { IAuthLoginRequest, IAuthLoginResponse } from '../../../../electron/dtos/Auth';

describe('Login System', () => {
  let authRepository = new PrismaAuthRepository();
  let userRepository = new PrismaUserRepository();

  beforeEach(async () => {
    // Limpa dados de teste
    await prisma.session.deleteMany();
    await prisma.user.deleteMany();
  });

  it('deve fazer login com credenciais válidas', async () => {
    // 1. Cria utilizador de teste
    await userRepository.create(userMock);

    // 2. Tenta login
    const result = await authRepository.login(
        userMock.email, 
        userMock.password, 
        userMock as IUserCustom, 
        false);

    // 3. Verifica resultado
    expect(result).toHaveProperty('token');
    expect(result).toHaveProperty('user');
    expect(result.user.email).toBe(userMock.email);
    expect(result).toHaveProperty('expires_at');
  });

  it('deve rejeitar login com senha inválida', async () => {
    await userRepository.create(userMock);

    await expect(
      authRepository.login(
          userMock.email, 
          'senha-errada',
        userMock as IUserCustom,
        false
      )
    ).rejects.toThrow('Credenciais inválidas');
  });

  it('deve rejeitar login com email inexistente', async () => {
    await expect(
      authRepository.login(
        userMock.email, 
        'senha-errada',
        userMock as IUserCustom,
        false
      )
    ).rejects.toThrow('Credenciais inválidas');
  });

  it('deve criar sessão no banco após login', async () => {
    const user = await userRepository.create(userMock);
    const result = await authRepository.login(
        userMock.email, 
        userMock.password,
        userMock as IUserCustom,
        false
      )

    // Verifica se sessão foi criada
    const session = await prisma.session.findUnique({
      where: { token: result.token },
    });

    expect(session).not.toBeNull();
    expect(session?.id_user).toBe(user.id);
  });

  it('deve validar sessão correctamente', async () => {
    await userRepository.create(userMock);

    const result = await authRepository.login(
        userMock.email, 
        userMock.password,
        userMock as IUserCustom,
        false
      )

    // Valida sessão
    const session = await authRepository.validateSession(result.token);

    expect(session).not.toBeNull();
    expect(session?.id_user).toBeDefined();
  });

  it('deve rejeitar token inválido', async () => {
    const session = await authRepository.validateSession('token-invalido');
    expect(session).toBeNull();
  });

  it('deve fazer logout e invalidar sessão', async () => {
    await userRepository.create(userMock);

     const result = await authRepository.login(
        userMock.email, 
        userMock.password,
        userMock as IUserCustom,
        false
      )

    // Faz logout
    await authRepository.logout(result.token);

    // Tenta validar sessão após logout
    const session = await authRepository.validateSession(result.token);
    expect(session).toBeNull();
  });

  it('deve permitir "lembrar-me" com expiração maior', async () => {
    await userRepository.create(userMock);

     const result = await authRepository.login(
        userMock.email, 
        userMock.password,
        userMock as IUserCustom,
        true
      )

    const session = await prisma.session.findUnique({
      where: { token: result.token },
    });

    // Verifica que expira em ~30 dias
    const diffDays = Math.ceil(
      (session!.expires_at.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
    );

    expect(diffDays).toBeGreaterThan(25); // pelo menos 25 dias
  });

  it('deve limpar sessões expiradas', async () => {
    const user = await userRepository.create(userMock);

    // Cria sessão expirada manualmente
    await prisma.session.create({
      data: {
        id_user: user.id,
        token: 'token-expirado',
        expires_at: new Date('2020-01-01'), // já expirada
      },
    });

    // Limpa sessões expiradas
    await authRepository.cleanExpiredSessions(user.id);

    // Verifica que foi removida
    const session = await prisma.session.findUnique({
      where: { token: 'token-expirado' },
    });

    expect(session).toBeNull();
  });

  it('deve rejeitar login de usuário inactivo', async () => {
    const user = await userRepository.create(userMock);

    // Desactiva usuário
    await prisma.user.update({
      where: { id: user.id },
      data: { status: false },
    });

    await expect(
      authRepository.login(
        userMock.email, 
        userMock.password,
        userMock as IUserCustom
      )
    ).rejects.toThrow('Usuário inactivo');
  });
});