import exrpress, { type Express , type Request, type Response } from "express"


const app = exrpress();

app.get("/", (req : Request , res : Response)=>{
    res.send("Hellow World")
});

app.listen(5000, ()=>{
    console.log("The server is running on port 3000");
})