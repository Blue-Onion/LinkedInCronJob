import express, { Request, Response } from "express";
export function createServer() {
  const app = express();
  app.use(express.json());
  app.get("/", (_req: Request, res: Response) => {
    res.json({
      status: "Ok",
    });
  });
  return app;
}
