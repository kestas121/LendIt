import jwt from "jsonwebtoken";
import config from "../core/config.js";
import userRepository from "../database/models/usersRepository.js";
import argon2 from "argon2";


const authenticationService = {
    async login(email, password) {

        const user = await userRepository.findByEmail(email);

        if (user === null) {
            console.log("nera userio");
            return {
                success: false,
            };
        }

        if (user.locked_until && new Date(user.locked_until) > new Date()) {
            console.log("neleidziama");
            return {
                success: false,
                reason: "ACCOUNT_LOCKED",
                lockedUntil: user.locked_until
            };
        }

        const isPasswordValid = await argon2.verify(
            user.password_hash,
            password
        );
       

        if (!isPasswordValid) {
            const loginAttempts = user.failed_login_attempts + 1;
            if (loginAttempts >= 5) {
                await userRepository.lockAccount(user.id);
            } else {
                await userRepository.updateFailedAttempts(user.email, loginAttempts);
            }
            console.log("blogas pswd");
             return {
                success: false,
            };
        }

        const accessToken = jwt.sign(
            {},
            config.jwt.secret,
            {
                algorithm: "HS256",
                subject: String(user.id),
                issuer: config.jwt.issuer,
                audience: config.jwt.audience,
                expiresIn: config.jwt.expiresIn,
            },
        );
        return {
            success: true,
            accessToken,
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
            },
        };
    },

    async authenticate(accessToken) {
        try {
            // Patikriname JWT parašą, algoritmą ir registruotus claims.
            // Jei tokenas negalioja, jwt.verify() išmeta klaidą.
            const payload = jwt.verify(accessToken, config.jwt.secret, {
                algorithms: ["HS256"],
                issuer: config.jwt.issuer,
                audience: config.jwt.audience,
            });
            const result = await userRepository.findById(payload.sub);


            // sub (subject) nurodo vartotojo identifikatorių.
            return {
                id: Number(payload.sub),
                role: result.rows[0].role,
            };
        } catch {
            return null;
        }
    },
};

export default authenticationService;