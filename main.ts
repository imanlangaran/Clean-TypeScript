import CreateUser from "./core/usecase/createUser";
import GetUser from "./core/usecase/getUser";
import { InMemoryUserRepository } from "./infra/data/user.in-memory.repository";

const inMemoryUserRepo = new InMemoryUserRepository();

const createUserUseCase = new CreateUser(inMemoryUserRepo);
const getUserUseCase = new GetUser(inMemoryUserRepo);

const main = async () => {

  const createUserResult = await createUserUseCase.execute({ id: "123", name: "iman" });
  console.log("1. ", createUserResult);

  const getUserResult = await getUserUseCase.execute("iman");
  console.log("2. ", getUserResult);


  try {
    console.log("3. ",
      await createUserUseCase.execute({ id: "124", name: "iman" })
    );
  } catch (e) {
    console.log(e)
  }

  console.log("4. ",
    await getUserUseCase.execute("imann")
  );
}

main()