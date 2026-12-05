import { Router } from "express"
import userController from "./users.controller.ts"

export const adminUserRouter = Router()


adminUserRouter.get("/", userController.listUsers)