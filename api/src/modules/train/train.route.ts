import { Router } from "express"
import trainConteroller from "./train.controller.ts"

export const trainRouter = Router();

trainRouter.get("/", trainConteroller.getAllTrains);

