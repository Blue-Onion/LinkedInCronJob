import { randomUUID } from "node:crypto";
import { db } from "../lib/db";
import { responseJson } from "../model/res";
import bcrypt from "bcryptjs";
const round = 12;
const hashPassword = (pass: string) => bcrypt.hash(pass, round);
export async function createuser(
  userData: createUserSchema,
): Promise<responseJson<{ id: string }>> {
  if (!userData.name) {
    const err = new Error("Name is required");
    (err as Error & { statusCode: number }).statusCode = 400;
    throw err;
  }

  if (!userData.email) {
    const err = new Error("Email is required");
    (err as Error & { statusCode: number }).statusCode = 400;
    throw err;
  }

  if (!userData.password) {
    const err = new Error("Password is required");
    (err as Error & { statusCode: number }).statusCode = 400;
    throw err;
  }
  const password = await hashPassword(userData.password);
  const id = randomUUID();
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
  const user = await db.user.create({
    data: {
      id: id,
      name: userData.name,
      email: userData.email,
      password: password,
    },
    select: {
      id: true,
    },
  });
  const res: responseJson<typeof user> = {
    status: 201,
    success: true,
    data: user,
  };
  return res;
}
// function getUserByID() {}
// function getUserByMail() {}
// function getUserByUsername() {}
