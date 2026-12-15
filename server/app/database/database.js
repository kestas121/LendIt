import { Pool } from "pg";

// Visas prisijungimas aprašomas viena eilute:
// postgresql://<vartotojas>:<slaptažodis>@<hostas>:<portas>/<duomenų_bazė>
// Docker'yje hostas yra "postgres" (serviso vardas), lokaliai – "localhost".
if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not set");
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// on() užregistruoja įvykio klausytoją, kuris iškviečia funkciją,
// kai PostgreSQL Pool išsiunčia "error" įvykį.
pool.on("error", (err) => {
  console.error("Unexpected PostgreSQL pool error:", err);
});

export default pool;
