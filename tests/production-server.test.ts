import { spawn, type ChildProcess } from "node:child_process";
import { createServer } from "node:net";
import { join } from "node:path";
import { loadEnvConfig } from "@next/env";
import { Pool } from "pg";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

let server: ChildProcess | undefined;
let serverOutput = "";
let baseUrl: string;
let databasePool: Pool | undefined;

function loadDevelopmentEnvironment() {
  const nodeEnv = process.env.NODE_ENV;
  Reflect.set(process.env, "NODE_ENV", "development");

  try {
    loadEnvConfig(process.cwd(), true, console, true);
  } finally {
    if (nodeEnv === undefined) {
      Reflect.deleteProperty(process.env, "NODE_ENV");
    } else {
      Reflect.set(process.env, "NODE_ENV", nodeEnv);
    }
  }

  if (!process.env.DATABASE_URL) {
    throw new Error(
      "Defina DATABASE_URL em .env.development e inicie o PostgreSQL com docker compose up -d.",
    );
  }

  return process.env.DATABASE_URL;
}

async function getAvailablePort() {
  return new Promise<number>((resolve, reject) => {
    const portServer = createServer();
    portServer.once("error", reject);
    portServer.listen(0, "127.0.0.1", () => {
      const address = portServer.address();
      if (!address || typeof address === "string") {
        portServer.close();
        reject(new Error("Não foi possível obter uma porta disponível."));
        return;
      }

      portServer.close((error) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(address.port);
      });
    });
  });
}

describe("servidor de produção", () => {
  beforeAll(async () => {
    databasePool = new Pool({
      connectionString: loadDevelopmentEnvironment(),
    });
    await databasePool.query("SELECT 1");

    const port = await getAvailablePort();
    baseUrl = `http://127.0.0.1:${port}`;
    server = spawn(
      process.execPath,
      [
        join(process.cwd(), "node_modules", "next", "dist", "bin", "next"),
        "start",
        "--hostname",
        "127.0.0.1",
        "--port",
        String(port),
      ],
      {
        cwd: process.cwd(),
        env: {
          ...process.env,
          NODE_ENV: "production",
          POSTGRES_USER: "invalid_user",
          POSTGRES_PASSWORD: "invalid_password",
          POSTGRES_DB: "invalid_database",
          NEXT_TELEMETRY_DISABLED: "1",
        },
        stdio: ["ignore", "pipe", "pipe"],
      },
    );

    server.stdout?.on("data", (chunk: Buffer) => {
      serverOutput += chunk.toString();
    });
    server.stderr?.on("data", (chunk: Buffer) => {
      serverOutput += chunk.toString();
    });

    const deadline = Date.now() + 30_000;
    while (Date.now() < deadline) {
      if (server.exitCode !== null || server.signalCode !== null) {
        throw new Error(`O servidor encerrou ao iniciar.\n${serverOutput}`);
      }

      const response = await fetch(baseUrl).then(
        (result) => result,
        (error: unknown) => {
          if (error instanceof TypeError) {
            return undefined;
          }
          throw error;
        },
      );
      if (response) {
        return;
      }

      await new Promise((resolve) => setTimeout(resolve, 250));
    }

    throw new Error(`O servidor não iniciou em 30 segundos.\n${serverOutput}`);
  }, 35_000);

  afterAll(async () => {
    if (server && server.exitCode === null && server.signalCode === null) {
      const exited = new Promise<void>((resolve) => {
        server?.once("exit", () => resolve());
      });
      server.kill("SIGTERM");
      await exited;
    }

    await databasePool?.end();
  });

  it("responde 200 na home e mostra Em Construção", async () => {
    const response = await fetch(baseUrl);

    expect(response.status).toBe(200);
    expect(await response.text()).toContain("Em Construção");
  });

  it("responde 404 para um endereço inexistente", async () => {
    const response = await fetch(`${baseUrl}/endereco-inexistente-para-teste`);

    expect(response.status).toBe(404);
  });

  it("retorna o horário atual e o status real do PostgreSQL", async () => {
    const requestStartedAt = Date.now();
    const response = await fetch(`${baseUrl}/api/v1/status`);
    const responseReceivedAt = Date.now();

    expect(response.status).toBe(200);

    const body = await response.json();
    const database = body.dependencies.database;
    const updatedAt = new Date(body.updated_at);

    if (!databasePool) {
      throw new Error("A conexão de teste com o PostgreSQL não foi iniciada.");
    }

    const { rows } = await databasePool.query<{
      version: string;
      max_connections: number;
      opened_connections: number;
    }>(`
      SELECT
        current_setting('server_version') AS version,
        current_setting('max_connections')::integer AS max_connections,
        count(*)::integer AS opened_connections
      FROM pg_stat_activity
      WHERE datname = current_database()
    `);

    expect(updatedAt.toISOString()).toBe(body.updated_at);
    expect(updatedAt.getTime()).toBeGreaterThanOrEqual(requestStartedAt);
    expect(updatedAt.getTime()).toBeLessThanOrEqual(responseReceivedAt);
    expect(database).toEqual(rows[0]);
    expect(database.version).toMatch(/^19\.0(?:\s|$)/);
  });
});
