import { IResultPaginated } from "../dtos/Pagination";
import { 
        IUserCreateRequest,
        IUserCustom,
        IUserUpdateRequest,
        IUserUpdateCredentialsRequest,
        IUserUpdateCredentialsResponse,
        IUserUpdateImageResponse
     } from "../dtos/User";


export interface IUserRepository {
    create: (data: IUserCreateRequest) => Promise<IUserCustom | Error>;
    findAll: (page: number, perPage: number) => Promise<IResultPaginated>;
    findAllDeleted: (page: number, perPage: number) => Promise<IResultPaginated>;
    findByEmail: (email: string) => Promise<IUserCustom | null>;
    findById: (id: string) => Promise<IUserCustom | null>;
    update: (id: string, data: IUserUpdateRequest) => Promise<IUserCustom | Error>
    updateImage: (filename: string, id: string) => Promise<IUserUpdateImageResponse>
    updateCredentials: (data: IUserUpdateCredentialsRequest, id: string) => Promise<IUserUpdateCredentialsResponse>
    delete: (id: string, user: string) => Promise<void>;
} 

