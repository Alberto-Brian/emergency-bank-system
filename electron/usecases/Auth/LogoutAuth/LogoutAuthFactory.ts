import { PrismaAuthRepository } from "../../../../electron/repositories/implementations/prisma/PrismaAuthRepository";
import { LogoutAuthUseCase } from "./LogoutAuthUseCase";
import { LogoutAuthController } from "./LogoutAuthController";

export function LogoutAuthFactory(): LogoutAuthController {
    const prismaAuthRepository = new PrismaAuthRepository();
    const logoutAuthUseCase = new LogoutAuthUseCase(prismaAuthRepository);
    const logoutAuthController = new LogoutAuthController(logoutAuthUseCase);
    return logoutAuthController
}