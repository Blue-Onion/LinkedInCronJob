import { Request, Response } from "express";
import { CreateUserSchema } from "../schema/user";
import { createUser } from "../services/user.services";

export async function handlerCreateUser(
  req: Request<{}, {}, createUserSchema>,
  res: Response,
) {
  try {
    const body = CreateUserSchema.parse(req.body);
    const response = await createUser(body);
    return res.status(response.status).json(response);
  } catch (error) {
    const err = error as Error & { statusCode?: number };
    return res.status(err.statusCode ?? 500).json({
      success: false,
      message: err.message || "Internal Server Error",
    });
  }
}
