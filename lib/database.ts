import { Pool } from "pg";

let pool: Pool | undefined;

export function getPool() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error("A variável de ambiente DATABASE_URL não está definida.");
  }

  pool ??= new Pool({ connectionString });
  return pool;
}
