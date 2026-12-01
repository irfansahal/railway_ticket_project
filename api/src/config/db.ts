import { MongoClient } from "mongodb";
import 'dotenv/config'

const client = new MongoClient(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.nphrpiz.mongodb.net/`);

export async function connectToMongoDB(){
  try {
    await client.connect();
        console.log("You successfully connected to MongoDB!");
     return client   
  } catch (error) {
    console.log(error)
  }
}

export const db = client.db("railwayDB")