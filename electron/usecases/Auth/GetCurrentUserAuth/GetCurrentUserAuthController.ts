import { IAuthCurrentUser } from "../../../../electron/dtos/Auth";
import { GetCurrentUserAuthUseCase } from "./GetCurrentUserAuthUseCase";

export class GetCurrentUserAuthController {
    constructor(
        private authUseCase: GetCurrentUserAuthUseCase
    ){}
    async handle(token: string): Promise<IAuthCurrentUser | null>{
        try {
                const result = await this.authUseCase.execute(token)
                return result
        } catch (error: any) {
           throw new Error(error.message || 'Erro ao buscar o utilizar pelo token!!');
        }
    }
}