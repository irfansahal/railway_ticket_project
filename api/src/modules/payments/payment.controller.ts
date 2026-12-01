import type { Request , Response } from "express";
import paymentController from "./payment.service.ts"

const getAllPayments = async (req : Request ,res : Response) => {
    const payments = await paymentController.loadAllPayments();
    res.send({ data : payments})
}

export default {
    getAllPayments
}