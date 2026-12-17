import express from "express";

import cors from "cors";

import config from "./core/config.js";
import pool from "./database/database.js";

// Repositories
import { createUsersRepository } from "./repositories/usersRepository.js";

// Services
import { createAuthenticationService } from "./services/authenticationService.js";

// Controllers
import { createAuthenticationController } from "./controllers/authenticationController.js";

//Routes
import { createAuthenticationRouter } from "./routes/authenticationRoutes.js";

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
const authenticationService = createAuthenticationService(usersRepository);

// Valdiklių (controllers) sukūrimas
const authenticationController = createAuthenticationController(
    authenticationService,
);

// Maršrytų sukūrimas
const authenticationRouter = createAuthenticationRouter(
    authenticationController,
);

// api mmaršrutų registravimas
app.use("/api/v1/auth", authenticationRouter);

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
