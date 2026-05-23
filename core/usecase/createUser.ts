import { IUserDTO, User } from "../entity/user";
import { IUserRepository } from "../interface/user";

export default class CreateUser {
  userRepository: IUserRepository;

  constructor(userRepository: IUserRepository) {
    this.userRepository = userRepository;
  }

  async execute(createUserData: IUserDTO): Promise<User> {
    const existingUser = await this.userRepository.find(createUserData.name);
    if (existingUser) {
      throw new Error('user already exist');
    }

    return await this.userRepository.add(createUserData);
  }
}