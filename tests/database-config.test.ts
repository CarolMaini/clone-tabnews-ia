import { describe, expect, it } from "vitest";
import { getDatabasePoolConfig } from "../lib/database";

describe("configuração de conexão com PostgreSQL", () => {
  it("prioriza DATABASE_URL sobre as credenciais separadas", () => {
    const config = getDatabasePoolConfig({
      DATABASE_URL: "postgresql://neon.example/database?sslmode=require",
      POSTGRES_USER: "ignored_user",
      POSTGRES_PASSWORD: "ignored_password",
      POSTGRES_DB: "ignored_database",
    });

    expect(config.connectionString).toBe(
      "postgresql://neon.example/database?sslmode=require",
    );
  });

  it("monta a URL com credenciais separadas e habilita SSL validado para hosts remotos", () => {
    const config = getDatabasePoolConfig({
      POSTGRES_USER: "local_user",
      POSTGRES_PASSWORD: "pass@word",
      POSTGRES_DB: "local_db",
      POSTGRES_HOST: "db.example",
    });

    expect(config.connectionString).toBe(
      "postgresql://local_user:pass%40word@db.example:5432/local_db",
    );
    expect(config.ssl).toEqual({ rejectUnauthorized: true });
  });

  it("mantém a conexão local sem SSL por padrão", () => {
    const config = getDatabasePoolConfig({
      POSTGRES_USER: "local_user",
      POSTGRES_PASSWORD: "local_password",
      POSTGRES_DB: "local_db",
    });

    expect(config.ssl).toBe(false);
  });
});
