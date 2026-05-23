import { IUserDTO, User } from "../entity/user";
import { IUserRepository } from "../interface/user";

export default class GetUser {
  userRepository: IUserRepository;

  constructor(userRepository: IUserRepository) {
    this.userRepository = userRepository;
  }

  async execute(name: string): Promise<User | null> {
    return await this.userRepository.find(name);
  }
}