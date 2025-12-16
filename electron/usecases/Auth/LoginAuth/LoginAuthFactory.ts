import { PrismaAuthRepository } from "../../../../electron/repositories/implementations/prisma/PrismaAuthRepository";
import  { PrismaUserRepository } from "../../../../electron/repositories/implementations/prisma/PrismaUserRepository";
import { LoginAuthUseCase } from "./LoginAuthUseCase";
import { LoginAuthController } from "./LoginAuthController";

export function LoginAuthFactory(): LoginAuthController {
    const prismaAuthRepository = new PrismaAuthRepository();
    const prismaUserRepository = new PrismaUserRepository();
    const loginAuthUseCase = new LoginAuthUseCase(prismaAuthRepository, prismaUserRepository);
    const loginAuthController = new LoginAuthController(loginAuthUseCase);
    return loginAuthController
}   