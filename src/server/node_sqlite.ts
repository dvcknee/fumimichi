import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import type { SqlDatabase, SqlParam } from './db';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MIGRATIONS_DIR = path.resolve(__dirname, '../../migrations');

export function createNodeSqliteDatabase(filename: string = ':memory:'): SqlDatabase {
  if (filename !== ':memory:') {
    fs.mkdirSync(path.dirname(filename), { recursive: true });
  }
  const sqlite = new DatabaseSync(filename);
  sqlite.exec('PRAGMA foreign_keys = ON;');
  const migrationFiles = fs
    .readdirSync(MIGRATIONS_DIR)
    .filter((name) => name.endsWith('.sql'))
    .sort();
  for (const file of migrationFiles) {
    const migrationSql = fs.readFileSync(path.join(MIGRATIONS_DIR, file), 'utf8');
    sqlite.exec(migrationSql);
  }

  return {
    async queryFirst<T>(sql: string, params: SqlParam[] = []): Promise<T | null> {
      const stmt = sqlite.prepare(sql);
      const row = stmt.get(...params) as T | undefined;
      return row ?? null;
    },
    async queryAll<T>(sql: string, params: SqlParam[] = []): Promise<T[]> {
      const stmt = sqlite.prepare(sql);
      return stmt.all(...params) as unknown as T[];
    },
    async execute(sql: string, params: SqlParam[] = []): Promise<void> {
      const stmt = sqlite.prepare(sql);
      stmt.run(...params);
    },
  };
}
