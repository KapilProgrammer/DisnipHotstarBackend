import express from "express"
import { upgradePlan } from "../controllers/subscription.controller.js"

const updatePlane = express.Router()

updatePlane.put('/updatePlane',upgradePlan)

export default updatePlane
