import { randomUUID } from "node:crypto";
import { db } from "../lib/db";
import { responseJson } from "../model/res";
import bcrypt from "bcryptjs";
import { CreateUserInput } from "../schema/user";
const round = 12;
const hashPassword = (pass: string) => bcrypt.hash(pass, round);
export async function createUser(
  userData: CreateUserInput,
): Promise<responseJson<{ id: string }>> {
  const existingUser = await db.user.findUnique({
    where: {
      email: userData.email,
    },
  });

  if (existingUser) {
    const err = new Error("Email already exists");
    (err as Error & { statusCode: number }).statusCode = 409;
    throw err;
  }

  const password = await hashPassword(userData.password);

  const user = await db.user.create({
    data: {
      id: randomUUID(),
      name: userData.name,
      email: userData.email,
      password,
    },
    select: {
      id: true,
    },
  });

  return {
    status: 201,
    success: true,
    data: user,
  };
}
// function getUserByID() {}
// function getUserByMail() {}
// function getUserByUsername() {}
