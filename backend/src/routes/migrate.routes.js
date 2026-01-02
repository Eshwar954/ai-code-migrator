import express from "express";
import { migrateCode } from "../controllers/migrate.controller.js";

const router = express.Router();

router.post("/", migrateCode);

export default router;
