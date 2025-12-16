import { IAuthLoginRequest, IAuthLoginResponse } from "../../../../electron/dtos/Auth";
import { LoginAuthUseCase } from "./LoginAuthUseCase";

export class LoginAuthController {
  constructor(private loginUseCase: LoginAuthUseCase) {}

  async handle(data: IAuthLoginRequest): Promise<IAuthLoginResponse | Error> {
    try {
      const result = await this.loginUseCase.execute(data);
      return result;
    } catch (error: any) {
      throw new Error(error.message || 'Erro ao fazer login');
    }
  }
}