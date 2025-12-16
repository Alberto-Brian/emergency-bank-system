import { IAuthSessionData } from "../../../../electron/dtos/Auth";
import { IAuthRepository } from "../../../../electron/repositories/IAuthRepository";

export class ValidateSessionAuthUseCase {
    constructor(
        private authRepository: IAuthRepository
    ){}

 async execute(token: string): Promise<IAuthSessionData | null>{
        const auth = await this.authRepository.validateSession(token)
        return auth
    }
}