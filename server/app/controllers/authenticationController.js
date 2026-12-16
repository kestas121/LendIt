import authService from "../services/authenticationService.js";
import { validateUserLoginBody } from "../schemas/authenticateSchema.js";
import cookieOptions from "../core/cookies.js"
import usersRepository from "../database/models/usersRepository.js";

const authenticationController = {
    async login(req, res, next) {

        if (!validateUserLoginBody(req.body)) {
            console.log("validacija veikia");
            const error = new Error(validateUserLoginBody.errors[0].message);
            error.status = 400;
            error.details = validateUserLoginBody.errors;
            return next(error);
        }

        const { email, password } = req.body;

        try {
        
            const result = await authService.login(email, password);
       
            if (result.success === false) {
                if( result.reason === "ACCOUNT_LOCKED") {
                    return res.status(401).json({
                    error: {
                        message: `Account is locked until ${result.lockedUntil}`,
                    },
                });
                }
                return res.status(401).json({
                    error: {
                        message: "Invalid email or password",
                    },
                });
            }

            res.cookie("accessToken", result.accessToken, cookieOptions);

            res.status(200).json({
                data: {
                    user: result.user,
                },
            });
        } catch (error) {
            console.error("LOGIN ERROR:", error);
            next(error);
        }
    },

    logout(req, res, next) {
        try {
            // JWT saugomas naršyklės slapuke.
            // Atsijungiant pašaliname slapuką.
            res.clearCookie("accessToken", cookieOptions);

            // 204 No Content reiškia, kad atsijungimas sėkmingas,
            // tačiau atsakymo turinys negrąžinamas.
            res.status(204).end();
        } catch (error) {
            next(error);
        }
    },
};

export default authenticationController;
