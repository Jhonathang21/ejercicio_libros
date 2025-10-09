import express from "express";
import { registrar, login, validarToken } from "../controller/authcontroller.js";

const router = express.Router();

router.post("/register", registrar);
router.post("/login", login);
router.get("/validate", validarToken);

export default router;
