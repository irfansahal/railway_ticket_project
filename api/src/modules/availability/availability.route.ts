import express , { type Request , type Response } from "express"

// export const availabilityRouter = express.Router({ caseSensitive : true , strict : true });

export const availabilityRouter = express.Router();

availabilityRouter.get("/", (req : Request, res :Response)=>{
    res.send("Events route is working")
});

availabilityRouter.get("/events", (req:Request, res:Response)=>{
    res.send({message : "Tom Tom"}) 
})