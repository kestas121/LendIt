import express from "express";

import cors from "cors";

import config from "./core/config.js";
import pool from "./database/database.js";

// Repositories
import { createUsersRepository } from "./repositories/usersRepository.js";

// Services
import { createUserRegistrationService } from "./services/userRegistrationService.js";

// Controllers
import { createUserRegistrationController } from "./controllers/userRegistrationController.js";

//Routes
import { createUserRegistrationRouter } from "./routes/userRegistrationRoutes.js";

const app = express();

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    }),
);

app.use(express.json());

// Repositorijų sukūrimas
const usersRepository = createUsersRepository(pool);

// Servisų sukūrimas
const userRegistrationService = createUserRegistrationService(usersRepository);

// Valdiklių (controllers) sukūrimas
const userRegistrationController = createUserRegistrationController(
    userRegistrationService,
);

// Maršrytų sukūrimas
const userRegistrationRouter = createUserRegistrationRouter(
    userRegistrationController,
);

// api mmaršrutų registravimas
app.use("/api/v1/auth", userRegistrationRouter);

// Centralizuotas klaidų apdorojimas
app.use((err, req, res, _next) => {
    return res.status(err.status || 500).json({
        error:
            err.status && err.status < 500
                ? err.message
                : "Internal server error",
    });
});

console.log("------Initial commit ----");
console.log("------test merge ----");
app.listen(config.port, () => {
    console.log(`Server is running on port ${config.port}`);
    console.log(`Environment: ${config.environment}`);
    console.log(`Base URL: ${config.baseUrl}`);
});
