import { Router } from "express";
import { getAllUser } from "../controller/user.controller.js";

const router=Router()

router.get('/users',getAllUser)


export const userRoutes=router