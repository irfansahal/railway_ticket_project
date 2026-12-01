import type { Request , Response } from "express"
import trainData from "./train.service.ts"

const getAllTrains = async (req : Request, res : Response) => {
    const trains = await trainData.getTrainsData()
    res.send({data : trains })
}

export default {
    getAllTrains
}