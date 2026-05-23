import { IUserDTO, User } from "../../core/entity/user";
import { IUserRepository } from "../../core/interface/user";

export class InMemoryUserRepository implements IUserRepository {
  users: IUserDTO[];

  constructor() {
    this.users = [];
  }

  async add(user: IUserDTO): Promise<User> {
    this.users.push(user);
    return new User(user.id, user.name);
  }

  async find(name: string): Promise<User | null> {
    const user = this.users.filter((user) => user.name === name)
    
    return user.length ?
      new User(user[0].id, user[0].name) :
      null;
  }
}