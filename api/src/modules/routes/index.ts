import { Router } from "express";
import { trainRouter } from "../train/train.route.ts";
import { availabilityRouter } from "../availability/availability.route.ts"
import { paymentRouter } from "../payments/payment.route.ts";

export const router = Router();

router.use("/availability", availabilityRouter)
router.use("/pyments", paymentRouter)
router.use("/train", trainRouter)
