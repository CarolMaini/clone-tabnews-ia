import { spawn, type ChildProcess } from "node:child_process";
import { createServer } from "node:net";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

let server: ChildProcess | undefined;
let serverOutput = "";
let baseUrl: string;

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
        env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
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
    if (!server || server.exitCode !== null || server.signalCode !== null) {
      return;
    }

    const exited = new Promise<void>((resolve) => {
      server?.once("exit", () => resolve());
    });
    server.kill("SIGTERM");
    await exited;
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
});
