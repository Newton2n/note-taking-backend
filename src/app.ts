import express from "express";
import type { Application, Request, Response } from "express";
import loginRoute from "./modules/authentication/auth-route";
import errorHandler from "./middleware/errorHandler";
const app: Application = express();

//in build middleware
app.use(express.json()); 

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

//log in route
app.use("/", loginRoute);

//global error handler
app.use(errorHandler);

export default app;
