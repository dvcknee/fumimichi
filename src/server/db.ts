export type SqlParam = string | number | null;

export interface SqlDatabase {
  queryFirst<T>(sql: string, params?: SqlParam[]): Promise<T | null>;
  queryAll<T>(sql: string, params?: SqlParam[]): Promise<T[]>;
  execute(sql: string, params?: SqlParam[]): Promise<void>;
}

export interface D1PreparedStatementLike {
  bind(...values: SqlParam[]): {
    first<T = Record<string, unknown>>(): Promise<T | null>;
    all<T = Record<string, unknown>>(): Promise<{ results?: T[] }>;
    run(): Promise<unknown>;
  };
}

export interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

export function wrapD1Database(d1: D1DatabaseLike): SqlDatabase {
  return {
    async queryFirst<T>(sql: string, params: SqlParam[] = []): Promise<T | null> {
      const stmt = d1.prepare(sql).bind(...params);
      const row = await stmt.first<T>();
      return row ?? null;
    },
    async queryAll<T>(sql: string, params: SqlParam[] = []): Promise<T[]> {
      const stmt = d1.prepare(sql).bind(...params);
      const res = await stmt.all<T>();
      return res.results ?? [];
    },
    async execute(sql: string, params: SqlParam[] = []): Promise<void> {
      const stmt = d1.prepare(sql).bind(...params);
      await stmt.run();
    },
  };
}
