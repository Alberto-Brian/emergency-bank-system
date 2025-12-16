import { LogoutAuthUseCase } from "./LogoutAuthUseCase";

export class LogoutAuthController {
    constructor(
        private authUseCase: LogoutAuthUseCase
    ){}
    async handle(token: string): Promise<void>{
        try {
              await this.authUseCase.execute(token)
        } catch (error: any) {
           throw new Error(error.message || 'Erro ao validar o token!!');
        }
    }
}