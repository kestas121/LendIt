import express from "express";

import { validateRegisterBody } from "../schemas/userRegistration.js";

export const createUserRegistrationRouter = (userRegistrationController) => {
    const router = express.Router();

    router.post("/register", (req, res, next) => {
        //tikrinami registracijos duomenys
        if (!validateRegisterBody(req.body)) {
            const errors = validateRegisterBody.errors.map((error) => {
                const missingProperty =
                    error.params.errors?.[0]?.params?.missingProperty;

                const field =
                    missingProperty || error.instancePath.slice(1) || "body";

                return {
                    field,
                    message:
                        error.keyword === "errorMessage"
                            ? error.message
                            : "pateikti netinkami registracijos duomenys.",
                };
            });

            // grąžinamos visos validacijos klaidos
            return res
                .status(400)
                .json({ error: "Registracijos duomenys netinkami.", errors });
        }

        return userRegistrationController.register(req, res, next);
    });

    return router;
};
