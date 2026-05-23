import { IUserDTO, User } from '../entity/user';

export abstract class IUserRepository {
  abstract add(user: IUserDTO): Promise<User>;
  abstract find(name: string): Promise<User | null>;
}