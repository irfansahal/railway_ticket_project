import type { Role, UserDocument } from "./users.model.ts";
import { userCollection } from "./users.model.ts" 

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  image: string | null;
}

const projection = {
  name: 1,
  email: 1,
  role: 1,
  image: 1,
} as const;

const toPublicUser = (document : UserDocument) : PublicUser=> {
    return {
       id : document._id.toString(),
       name : document.name,
       email : document.email,
       role : document.role,
       image : document.image ?? null
    } 
}

 const listUsers = async () : Promise<PublicUser[]> => {
    const documents = await userCollection
    .find({}, { projection })
    .sort({ createdAt : 1 })
    .toArray();

    return documents.map(toPublicUser) 
}

export default{
    listUsers
}