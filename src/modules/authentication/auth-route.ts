import { Router } from "express";
import { registerController } from "./auth-controller";


const loginRoute = Router()

//register route
loginRoute.post("/register",registerController)


//login route
// loginRoute.post("/login",)






export default loginRoute