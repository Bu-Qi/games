// The same handler runs on Cloudflare D1 and this local SQLite adapter.
// esbuild emits this module beside the database, outside the public assets.
import { DatabaseSync } from "node:sqlite"
import { fileURLToPath } from "node:url"

const db = new DatabaseSync(fileURLToPath(new URL("rooms.sqlite", import.meta.url)))
db.exec(`
  PRAGMA busy_timeout = 3000;
  CREATE TABLE IF NOT EXISTS rooms (
    code TEXT PRIMARY KEY NOT NULL,
    version INTEGER NOT NULL,
    updated INTEGER NOT NULL,
    payload TEXT NOT NULL
  );
  CREATE INDEX IF NOT EXISTS room_expiry ON rooms (updated);
`)

export const env = {
  DB: {
    prepare(sql) {
      const statement = db.prepare(sql)
      return {
        bind(...args) {
          return {
            async first() { return statement.get(...args) ?? null },
            async run() { return {meta: statement.run(...args)} }
          }
        }
      }
    }
  }
}

export const closeDatabase = () => db.close()
