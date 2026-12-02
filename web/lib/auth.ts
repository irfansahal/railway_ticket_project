import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(`mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.nphrpiz.mongodb.net/`)
const db = client.db("railwayDB")

export const auth = betterAuth({
  //...
   database: mongodbAdapter(db, {
    client,
  }),
    emailAndPassword: { 
    enabled: true, 
  }, 
   user : {
     additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "user",
        input: true, // don't allow user to set role
      },
    },
   }

});

// ["passenger", "manager", "admin"]