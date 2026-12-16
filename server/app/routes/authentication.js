import express from "express";
// import { authenticate } from "../../dependencies/authenticationDependency.js";

import authenticationController from "../controllers/authenticationController.js";
const router = express.Router();

router.post("/login", authenticationController.login);


// router.post("/logout", authenticate, authenticationController.logout);

export default router;

