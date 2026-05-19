import express from "express"
import { validationResult } from "express-validator"
import { RegisterController } from "../controllers/auth.controller.js"
const appRouter=express.Router()

appRouter.post("/register",validationResult,RegisterController)

export default appRouter;