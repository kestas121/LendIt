import express from "express";

import cors from "cors"


import config from "./core/config.js";

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

app.use(express.json());




// Centralizuotas klaidų apdorojimas
app.use((err, req, res, _next) => {
  return res.status(err.status || 500).json({
    error:
      err.status && err.status < 500 ? err.message : "Internal server error",
  });
});

console.log("------Initial commit ----");
console.log("------test merge ----");
app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
  console.log(`Environment: ${config.environment}`);
  console.log(`Base URL: ${config.baseUrl}`);
});