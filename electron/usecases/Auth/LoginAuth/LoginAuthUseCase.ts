import { IAuthRepository } from "electron/repositories/IAuthRepository";
import { IAuthLoginRequest, IAuthLoginResponse } from "../../../../electron/dtos/Auth";
import { IUserRepository } from "electron/repositories/IUserRepository";
import { comparePassword } from "../../../../electron/utils/bcrypt";

export class LoginAuthUseCase {
    constructor(
        private authRepository: IAuthRepository,
        private userRepository: IUserRepository
    ){}

 async execute(data: IAuthLoginRequest): Promise<IAuthLoginResponse>{

    const userExists = await this.userRepository.findByEmail(data.email);
    if(!userExists){
        throw new Error("User does not exists!!")
    }

    if(!userExists.status){
        throw new Error("User already Deleted!!");
    }

    const isPasswordValid = comparePassword(data.password, userExists.password);
    if(!isPasswordValid) {
        throw new Error("Incorrect Password!!");
    }

        const result = await this.authRepository.login(
            data.email,
            data.password,
            userExists,
            data.rememberMe || false
        );
        return result
    }
}