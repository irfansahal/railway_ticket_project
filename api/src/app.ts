import exrpress, { type Express , type Request, type Response } from "express"
import { router } from "./modules/routes/index.ts"

const app = exrpress();

app.use("/api/v1", router)

app.get("/", (req : Request , res : Response)=>{
    res.send("Hellow World")
});

export default app;