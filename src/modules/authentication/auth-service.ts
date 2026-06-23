import { RegisterUser } from "./auth-interface";
import { prisma } from "../../lib/prisma";

export const registerService = async (payload: RegisterUser) => {

  const { email, name, password } = payload;
  if (!email || !name || !password) {
    throw new Error("All field are required");
  }

  //create user in db
  const createUserIntoDb = await prisma.user.create({
    data: {
      name: name,
      email: email,
      password: password,
    },
  });

  // remove password from returned object
  const { password: _password, ...userWithoutPassword } = createUserIntoDb;

  console.log("created user", userWithoutPassword);

  return userWithoutPassword;
};
