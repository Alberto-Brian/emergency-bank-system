import { IUserCreateRequest, IUserCustom } from "../../../../electron/dtos/User";
import { CreateUserUseCase } from "./CreateUserUseCase";

export class CreateUserController {
    constructor(
        private UseCase: CreateUserUseCase
    ){}
    async handle(data: IUserCreateRequest): Promise<IUserCustom | Error>{
        try {
                const result = await this.UseCase.execute(data)
                return result
        } catch (error: any) {
            throw new Error(error?.message || "Unexpected error")
        }
    }
}