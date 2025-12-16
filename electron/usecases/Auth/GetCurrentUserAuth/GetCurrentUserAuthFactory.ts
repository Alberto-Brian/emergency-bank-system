import { PrismaAuthRepository } from "../../../../electron/repositories/implementations/prisma/PrismaAuthRepository";
import { GetCurrentUserAuthUseCase } from "./GetCurrentUserAuthUseCase";
import { GetCurrentUserAuthController } from "./GetCurrentUserAuthController";

export function GetCurrentUserAuthFactory(): GetCurrentUserAuthController {
    const prismaAuthRepository = new PrismaAuthRepository();
    const validateSessionAuthUseCase = new GetCurrentUserAuthUseCase(prismaAuthRepository);
    const validateSessionAuthController = new GetCurrentUserAuthController(validateSessionAuthUseCase);
    return validateSessionAuthController
}