import { 
        IUserCustom,
        IUserCreateRequest, 
        IUserUpdateRequest,
        IUserUpdateCredentialsRequest,
       } from "../../../dtos/User";
import { IUserRepository } from "electron/repositories/IUserRepository";
import { v4 as uuid } from 'uuid'
import { hashPassword } from "electron/utils/bcrypt";
import { IResultPaginated } from "../../../dtos/Pagination";
import { resultPaginated } from "electron/helpers/pagination";

export class InMemoryUserRepository implements IUserRepository {
  users: IUserCustom[] = [];

  async create(data: IUserCreateRequest): Promise<Error | IUserCustom> {
    const user = {
      ...data,
      password: hashPassword(data.password)
    }
    this.users.push({
      ...user,
      id: uuid(),
      avatar: null,
      created_at: new Date(),
      updated_at: new Date(),
      status: true,
      deleted_at: null,
      deleted_by: null
    })

    return this.users[this.users.length - 1];
  }

  // async update(id: string, data: IUserUpdateRequest): Promise<Error | IUserCustom> {
  //   const user = this.users.filter((obj) => obj.id === id)
  //     // .map((item) => {
  //     //   item.email = data.email
  //     // });

  //   return this.users.filter((obj) => obj.id === id)[0]
  // }

  async update(id: string, data: IUserUpdateRequest): Promise<Error | IUserCustom> {
  const userIndex = this.users.findIndex((obj) => obj.id === id);
  
  if (userIndex === -1) {
    throw new Error('User not found');
  }

  this.users[userIndex] = {
    ...this.users[userIndex],
    ...data,
    updated_at: new Date()
  };

  return this.users[userIndex];
}

  async findAll(page: number, perPage: number): Promise<IResultPaginated> {
    return await resultPaginated(this.users, page, perPage);
  }

  async findAllDeleted(page: number, perPage: number): Promise<IResultPaginated> {
    const users = this.users.filter((user) => user.status === false);
    return await resultPaginated(users, page, perPage);
  }

  async findById(id: string): Promise<IUserCustom | null> {
    const user = this.users.filter((obj) => obj.id === id)[0]
    return user ?? null
  }

  async findByEmail(email: string): Promise<IUserCustom | null> {
    const user = this.users.filter((obj) => obj.email === email)[0]
    return user ?? null
  }

  async updateImage(filename: string, id: string): Promise<IUserCustom> {
    const user = this.users.filter((obj) => obj.id === id)[0]
    user.avatar = filename
    return user
  }

  async updateCredentials(data: IUserUpdateCredentialsRequest, id: string): Promise<IUserCustom> {
    const user = this.users.filter((obj) => obj.id === id)[0]
    user.password = hashPassword(data.new_password)
    return user
  }

 async delete(id: string, user: string): Promise<void> {
  const userIndex = this.users.findIndex((obj) => obj.id === id);
  
  if (userIndex !== -1) {
    this.users[userIndex].status = false;
    this.users[userIndex].deleted_at = new Date();
    this.users[userIndex].deleted_by = user;
  }
}

}