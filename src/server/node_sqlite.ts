import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import type { SqlDatabase, SqlParam } from './db';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const MIGRATION_PATH = path.resolve(__dirname, '../../migrations/0001_init.sql');

export function createNodeSqliteDatabase(filename: string = ':memory:'): SqlDatabase {
  if (filename !== ':memory:') {
    fs.mkdirSync(path.dirname(filename), { recursive: true });
  }
  const sqlite = new DatabaseSync(filename);
  sqlite.exec('PRAGMA foreign_keys = ON;');
  const migrationSql = fs.readFileSync(MIGRATION_PATH, 'utf8');
  sqlite.exec(migrationSql);

  return {
    async queryFirst<T>(sql: string, params: SqlParam[] = []): Promise<T | null> {
      const stmt = sqlite.prepare(sql);
      const row = stmt.get(...params) as T | undefined;
      return row ?? null;
    },
    async execute(sql: string, params: SqlParam[] = []): Promise<void> {
      const stmt = sqlite.prepare(sql);
      stmt.run(...params);
    },
  };
}
