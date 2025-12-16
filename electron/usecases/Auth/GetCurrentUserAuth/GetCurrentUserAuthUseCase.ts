import { IAuthCurrentUser } from "../../../../electron/dtos/Auth";
import { IAuthRepository } from "electron/repositories/IAuthRepository";

export class GetCurrentUserAuthUseCase {
    constructor(    
        private authRepository: IAuthRepository
    ){}

 async execute(token: string): Promise<IAuthCurrentUser | null>{
        const auth = await this.authRepository.getCurrentUser(token)
        return auth
    }
}