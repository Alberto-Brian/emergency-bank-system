import prisma from '../../../../electron/utils/prisma';
import { IUserRepository } from 'electron/repositories/IUserRepository';
import jwt from 'jsonwebtoken';

import { hashPassword } from '../../../../electron/utils/bcrypt';
import { resultPaginated } from '../../../../electron/helpers/pagination';
import { IResultPaginated } from '../../../../electron/dtos/Pagination';

import { JWT_SECRET } from '../../../../src/core';

import { 
         IUser,
         IUserCreateRequest,
         IUserCustom,
         IUserUpdateRequest,
         IUserUpdateCredentialsRequest,
         IUserUpdateCredentialsResponse,
         IUserUpdateImageResponse 
        } from '../../../../electron/dtos/User';


const db = prisma.user;        
export class PrismaUserRepository implements IUserRepository{

    async create(data: IUserCreateRequest): Promise<IUserCustom>{
        return await prisma.$transaction(async() => {

            const user = await db.create({ 
                data: {
                    username: data.username,
                    email: data.email,
                    password: hashPassword(data.password),
                    
                },
                
                select:{
                    id: true,
                    username: true,
                    email: true,
                    password: true,
                    avatar: true,
                    status: true,
                    created_at: true,
                    updated_at: true,
                    deleted_at: true,
                    deleted_by: true
                }
            })

            // const client = await prisma.client.create({ 
            //     data: {
            //         name: data.username,
            //         user: {
            //             connect: {
            //                 id: user.id
            //             }
            //         }
            //     },
            // })
            
            const token = jwt.sign(user as object, JWT_SECRET ?? "mysecret",
            { expiresIn: "10d"});
    
            return {...user, token}
        })
        
    }

    async findAll(page: number, perPage: number): Promise<IResultPaginated>{
        const users = await db.findMany({
             where: {
                AND: {
                    deleted_at: null,
                    deleted_by:'',
                    status: true
                }
             }
        });

        const result = resultPaginated(users, page, perPage);
        return result;
    }
    
     async findAllDeleted(page: number, perPage: number): Promise<IResultPaginated>{
         const users = await db.findMany({
                 where: {
                    AND: {
                        deleted_at: {not: null},
                        deleted_by: {not: ''},
                        status: false
                    }
                 }
         })

         const result = resultPaginated(users, page, perPage);
         return result;
     }

    async findByEmail(email: string): Promise<IUser | null>{
        const user = await db.findUnique({ where: { email } });
        return user;
    }

    async findById(id: string): Promise<IUser | null>{
        const user = await db.findUnique({ 
            where: { id },
        });
        return user;
    }

    async update (id: string, data: IUserUpdateRequest):
    Promise<IUserCustom | Error>{
        const user = await db.update({ 
            data,
            where: { id },
            select: {
                id: true,
                username: true,
                phone: true, 
                email: true,
                password: true,
                avatar: true,  
                gender: true, 
                address: true, 
                birthdate: true, 
                status: true,
                created_at: true,
                updated_at: true,
                deleted_at: true,
                deleted_by: true
            } 
         })

         return user
    }

    async updateImage (filename: string, id: string): 
    Promise<IUserUpdateImageResponse>{
        const user_image = await db.update({
            data: { avatar: filename },
            where: { id },
            select: {
                id: true,
                avatar: true,
                created_at: true,
                updated_at: true
            }

        })

        return user_image
    }

    async updateCredentials (data: IUserUpdateCredentialsRequest, id: string):
    Promise<IUserUpdateCredentialsResponse>{
        const user_credentials = await db.update({
            data: {
                email: data.email,
                password: hashPassword(data.new_password)
            },
            where: { id },
            select: {
                id: true,
                email: true,
                password: true,
                created_at: true,
                updated_at: true,
            }
    });

    return user_credentials;
}

    async delete(id: string, user: string): Promise<void> {
        await db.update({
            where: { id },
            data:{
                status: false,
                deleted_at: new Date(),
                deleted_by: user
            }
        })
    }

}