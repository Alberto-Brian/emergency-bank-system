import { PrismaUserRepository } from "../../../../electron/repositories/implementations/prisma/PrismaUserRepository";
import { CreateUserUseCase } from "./CreateUserUseCase";
import { CreateUserController } from "./CreateUserController";

export function CreateUserFactory(): CreateUserController {
    const prismaUserRepository = new PrismaUserRepository();
    const createUserUseCase = new CreateUserUseCase(prismaUserRepository);
    const createUserController = new CreateUserController(createUserUseCase);
    return createUserController
}