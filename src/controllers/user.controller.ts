import { Request, Response } from "express";
import { createuser } from "../services/user.services";

export async function handlerCreateUser(
  req: Request<{}, {}, createUserSchema>,
  res: Response,
) {
  try {
    const { name, email, password } = req.body;

    const createUserParam: createUserSchema = {
      name,
      email,
      password,
    };
    const response = await createuser(createUserParam);
    return res.status(response.status).json(response);
  } catch (error) {
    const err = error as Error & { statusCode?: number };
    return res.status(err.statusCode ?? 500).json({
      success: false,
      message: err.message || "Internal Server Error",
    });
  }
}
