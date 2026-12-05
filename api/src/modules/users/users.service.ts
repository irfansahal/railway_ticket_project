import { userCollection } from "./users.model.ts"



const listUsers = async () => {
//    return userRepository.listUsers()
   const users = await userCollection.find({}).toArray();
   return users   
}

export default {
    listUsers
}