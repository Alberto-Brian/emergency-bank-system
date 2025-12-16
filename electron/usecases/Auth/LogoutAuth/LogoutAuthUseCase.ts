import { IAuthRepository } from "../../../../electron/repositories/IAuthRepository";

export class LogoutAuthUseCase {
    constructor(
        private authRepository: IAuthRepository
    ){}

 async execute(token: string): Promise<void>{
        await this.authRepository.logout(token)
    }
}