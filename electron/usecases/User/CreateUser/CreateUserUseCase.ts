import {IUserRepository} from "../../../../electron/repositories/IUserRepository";
import { IUserCreateRequest, IUserCustom } from "../../../../electron/dtos/User";

export class CreateUserUseCase {
    constructor(
        private userRepository: IUserRepository
    ){}

 async execute(data: IUserCreateRequest): Promise<IUserCustom | Error>{

        const userExists = await this.userRepository.findByEmail(data.email);
        if(userExists){
            throw new Error('User already Exists!!')
        }

        const user = await this.userRepository.create(data);
        return user;
    }
}