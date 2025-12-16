import { PrismaAuthRepository } from "../../../../electron/repositories/implementations/prisma/PrismaAuthRepository";
import { ValidateSessionAuthUseCase } from "./ValidateSessionAuthUseCase";
import { ValidateSessionAuthController } from "./ValidateSessionAuthController";

export function ValidateSessionAuthFactory(): ValidateSessionAuthController {
    const prismaAuthRepository = new PrismaAuthRepository();
    const validateSessionAuthUseCase = new ValidateSessionAuthUseCase(prismaAuthRepository);
    const validateSessionAuthController = new ValidateSessionAuthController(validateSessionAuthUseCase);
    return validateSessionAuthController
}