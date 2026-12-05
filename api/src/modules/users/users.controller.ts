import type { Request , Response } from "express"
import userService from "./users.service.ts"

const listUsers = async ( req : Request , res : Response) => {
      const users = await userService.listUsers();
      res.send ({
        data : users 
      })
}

export default {
    listUsers
}