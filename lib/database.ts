import { Pool } from "pg";

let pool: Pool | undefined;

const localHosts = new Set(["localhost", "127.0.0.1", "::1", "postgres"]);

type DatabaseEnvironment = Record<string, string | undefined>;

function getConnectionString(environment: DatabaseEnvironment) {
  if (environment.DATABASE_URL) {
    return environment.DATABASE_URL;
  }

  const { POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_DB } = environment;

  if (!POSTGRES_USER || POSTGRES_PASSWORD === undefined || !POSTGRES_DB) {
    throw new Error(
      "Defina DATABASE_URL ou POSTGRES_USER, POSTGRES_PASSWORD e POSTGRES_DB.",
    );
  }

  const connection = new URL("postgresql://localhost");
  connection.username = POSTGRES_USER;
  connection.password = POSTGRES_PASSWORD;
  connection.hostname = environment.POSTGRES_HOST || "localhost";
  connection.port = environment.POSTGRES_PORT || "5432";
  connection.pathname = `/${encodeURIComponent(POSTGRES_DB)}`;

  return connection.toString();
}

export function getDatabasePoolConfig(
  environment: DatabaseEnvironment = process.env,
) {
  const connectionString = getConnectionString(environment);
  const connectionUrl = new URL(connectionString);
  const sslMode = connectionUrl.searchParams.get("sslmode");
  const useSsl =
    environment.DATABASE_SSL === "true" ||
    (environment.DATABASE_SSL !== "false" &&
      !localHosts.has(connectionUrl.hostname.replace(/^\[|\]$/g, "")));

  return {
    connectionString,
    ...(sslMode ? {} : { ssl: useSsl ? { rejectUnauthorized: true } : false }),
  };
}

export function getPool() {
  pool ??= new Pool(getDatabasePoolConfig());
  return pool;
}
