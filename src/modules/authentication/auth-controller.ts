import type { Request, Response } from "express";
import { registerService } from "./auth-service";
export const registerController = async (req: Request, res: Response) => {
  const createUser = await registerService(req.body);

  console.log("req url", req.url);

  console.log(req.body);

  res.status(201).json({
    success: true,
    message: "user created successful",
    data: createUser,
  });
};
