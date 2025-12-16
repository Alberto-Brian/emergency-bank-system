import { IAuthSessionData } from "../../../../electron/dtos/Auth";
import { ValidateSessionAuthUseCase } from "./ValidateSessionAuthUseCase";

export class ValidateSessionAuthController {
    constructor(
        private authUseCase: ValidateSessionAuthUseCase
    ){}
    async handle(token: string): Promise<IAuthSessionData | null>{
        try {
                const result = await this.authUseCase.execute(token)
                return result
        } catch (error: any) {
           throw new Error(error.message || 'Erro ao validar o token!!');
        }
    }
}