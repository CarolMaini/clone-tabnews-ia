import { getPool } from "../../../../lib/database";

type DatabaseStatus = {
  version: string;
  max_connections: number;
  opened_connections: number;
};

export async function GET() {
  const { rows } = await getPool().query<DatabaseStatus>(`
    SELECT
      current_setting('server_version') AS version,
      current_setting('max_connections')::integer AS max_connections,
      count(*)::integer AS opened_connections
    FROM pg_stat_activity
    WHERE datname = current_database()
  `);

  return Response.json({
    updated_at: new Date().toISOString(),
    dependencies: {
      database: rows[0],
    },
  });
}
