import app from "./app.ts";
import { connectToMongoDB } from "./config/db.ts";



app.listen(5000, ()=>{
    console.log("The server is running on port 3000");
    connectToMongoDB()
})
