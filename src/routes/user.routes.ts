import express from "express";
import { handlerCreateUser } from "../controllers/user.controller";
const router = express.Router();
router.post("/user", handlerCreateUser);
export default router;
