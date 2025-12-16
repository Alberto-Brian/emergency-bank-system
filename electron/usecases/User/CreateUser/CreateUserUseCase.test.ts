import { describe, it, expect, beforeEach } from 'vitest';
import { CreateUserUseCase } from './CreateUserUseCase';
import { CreateUserController } from './CreateUserController';
import { InMemoryUserRepository } from '../../../../electron/repositories/implementations/inMemory/InMemoryUserRepository';
import { IUserCreateRequest, IUserCustom } from '../../../../electron/dtos/User';
import { userMock } from '../../../../electron/tests/mocks/user';

describe('CreateUser Use Case', () => {
  let userRepository: InMemoryUserRepository;
  let createUserUseCase: CreateUserUseCase;
  let createUserController: CreateUserController;

  beforeEach(() => {
    // Cria uma nova instância para cada teste (isola os testes)
    userRepository = new InMemoryUserRepository();
    createUserUseCase = new CreateUserUseCase(userRepository);
    createUserController = new CreateUserController(createUserUseCase);
  });

  it('deve criar um novo usuário com sucesso', async () => {

    const result = await createUserController.handle(userMock) as IUserCustom;

    expect(result).toHaveProperty('id');
    expect(result.username).toBe('Alberto Brian');
    expect(result.email).toBe('alberto.brian@gmail.com');
    expect(result.password).not.toBe('root'); // senha deve estar hasheada
    expect(result.status).toBe(true);
  });

  it('deve retornar erro ao criar usuário com email duplicado', async () => {

    // Cria o primeiro usuário
    await createUserController.handle(userMock);

    // Tenta criar outro com o mesmo email
    const userData2: IUserCreateRequest = {
      username: 'Maria Silva',
      email: 'alberto.brian@gmail.com', // email duplicado
      password: '654321',
    };

    // Aqui você precisa adicionar validação no seu UseCase
    // Por enquanto, vou assumir que deveria lançar erro
    // const result = await createUserController.handle(userData2);
    
    // Ajuste conforme sua lógica de erro
    // expect(result).toBeInstanceOf(Error);
    await expect(
    createUserController.handle(userData2)
  ).rejects.toThrow('User already Exists!!');

  });

  it('deve hashear a senha do usuário', async () => {
    const result = await createUserController.handle(userMock) as IUserCustom;
    
    // Verifica se a senha foi hasheada (bcrypt gera hash com $2b$ no início)
    expect(result.password).toMatch(/^\$2[aby]\$/);
    expect(result.password).not.toBe('root');
  });

  it('deve criar usuário com campos opcionais vazios', async () => {
    const result = await createUserController.handle(userMock) as IUserCustom;

    expect(result.avatar).toBeNull();
    expect(result.created_at).toBeInstanceOf(Date);
    expect(result.updated_at).toBeInstanceOf(Date);
  });

  it('deve listar todos os usuários criados', async () => {
    // Cria 3 usuários
    await createUserController.handle({
      username: 'User 1',
      email: 'user1@example.com',
      password: '123456',
    });

    await createUserController.handle({
      username: 'User 2',
      email: 'user2@example.com',
      password: '123456',
    });

    await createUserController.handle({
      username: 'User 3',
      email: 'user3@example.com',
      password: '123456',
    });

    const result = await userRepository.findAll(1, 10);

    expect(result.data).toHaveLength(3);
    expect(result.totalItems).toBe(3);
    expect(result.paginator.currentPage).toBe(1);
  });

  it('deve encontrar usuário por email', async () => {
    await createUserController.handle(userMock);

    const user = await userRepository.findByEmail('alberto.brian@gmail.com');

    expect(user).not.toBeNull();
    expect(user?.username).toBe('Alberto Brian');
  });

  it('deve retornar null ao buscar usuário inexistente', async () => {
    const user = await userRepository.findByEmail('naoexiste@example.com');
    expect(user).toBeNull();
  });
});