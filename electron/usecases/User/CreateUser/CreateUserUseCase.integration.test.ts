import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { PrismaClient } from '@prisma/client';
import { PrismaUserRepository } from "../../../../electron/repositories/implementations/prisma/PrismaUserRepository";
import { IUserCustom } from "../../../../electron/dtos/User";

import { userMock } from '@/../electron/tests/mocks/user';

// Cria uma instância do Prisma para testes (usar banco em memória)
const prisma = new PrismaClient({
  // datasources: {
  //   db: {
  //     url: 'file:./test.db', // ou usar ':memory:' para banco totalmente em memória
  //   },
  // },
});

describe('PrismaUserRepository - Integration Tests', () => {
  let userRepository: PrismaUserRepository;

  // beforeAll(async () => {
  //   // Executa as migrations no banco de teste
  //   execSync('npx prisma migrate deploy', {
  //     env: {
  //       ...process.env,
  //       DATABASE_URL: 'file:./test.db',
  //     },
  //   });
  // });

  beforeEach(async () => {
    userRepository = new PrismaUserRepository();
    
    // Limpa o banco antes de cada teste
    await prisma.user.deleteMany();
  });

  afterEach(async () => {
    // Limpa o banco após cada teste
    await prisma.user.deleteMany();
  });

  // afterAll(async () => {
  //   await prisma.$disconnect();
  //   // Remove o arquivo de banco de teste
  //   const fs = require('fs');
  //   const testDbPath = path.join(process.cwd(), 'test.db');
  //   if (fs.existsSync(testDbPath)) {
  //     fs.unlinkSync(testDbPath);
  //   }
  // });

  it('deve criar um utilizador no banco de dados real', async () => {
    const result = await userRepository.create(userMock);

    expect(result).toHaveProperty('id');
    expect(result).toHaveProperty('token'); 
    expect(result.username).toBe(userMock.username);
    expect(result.email).toBe(userMock.email);
    expect(result.status).toBe(true);
    
    // Verifica se foi realmente salvo no banco
    const userFromDb = await prisma.user.findUnique({
      where: { email: userMock.email },
    });

    expect(userFromDb).not.toBeNull();
    expect(userFromDb?.username).toBe(userMock.username);
  });

  it('deve buscar utilizador por email', async () => {
    // Cria utilizador directamente no banco
    await prisma.user.create({
      data: userMock
    });

    const user = await userRepository.findByEmail(userMock.email);

    expect(user).not.toBeNull();
    expect(user?.username).toBe(userMock.username);
  });

  it('deve listar todos os utilizadores activos', async () => {
    // Cria 3 utilizadores
    const data = [
        { username: 'User 1', email: 'user1@test.com', password: 'pass1' },
        { username: 'User 2', email: 'user2@test.com', password: 'pass2' },
        { username: 'User 3', email: 'user3@test.com', password: 'pass3', status: false }, // inactivo
      ]
    // await prisma.user.createMany({ data });
    for(const user of data){
       await prisma.user.create({ data: user })
    }

    const result = await userRepository.findAll(1, 10);

    // Deve retornar apenas os 2 ativos
    expect(result.data).toHaveLength(2);
    expect(result.totalItems).toBe(2);
  });

  it('deve actualizar dados do utilizador', async () => {
    const user = await prisma.user.create({
      data: userMock
    });

    const updatedUser = await userRepository.update(user.id, {
      username: 'Alberto Massanza',
      phone: '123456789',
      gender: 'Masculino',
      address: null,
      birthdate: null
    }) as IUserCustom & { phone: string | null };

    expect(updatedUser.username).toBe('Alberto Massanza');
    expect(updatedUser.phone).toBe('123456789');
  });

  it('deve fazer soft delete do utilizador', async () => {
    const user = await prisma.user.create({
      data: userMock
    });

    await userRepository.delete(user.id, 'admin');

    const deletedUser = await prisma.user.findUnique({
      where: { id: user.id },
    });

    expect(deletedUser?.status).toBe(false);
    expect(deletedUser?.deleted_at).not.toBeNull();
    expect(deletedUser?.deleted_by).toBe('admin');
  });

  it('deve actualizar avatar do utilizador', async () => {
    const user = await prisma.user.create({
      data: userMock
    });

    const result = await userRepository.updateImage('avatar.jpg', user.id);

    expect(result.avatar).toBe('avatar.jpg');
    expect(result.id).toBe(user.id);
  });

  it('deve validar transação ao criar utilizador', async () => {
    // Se algo der errado na transação, nada deve ser salvo
    const result = await userRepository.create(userMock);

    expect(result).toHaveProperty('token');
    
    // Verifica que o utilizador foi criado
    const usersCount = await prisma.user.count();
    expect(usersCount).toBe(1);
  });
});