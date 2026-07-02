import { DataSource } from 'typeorm';
import { Investor } from './entity/Investor';

const isProd = process.env.NODE_ENV === 'production';

const postgresConfig = {
  type: 'postgres' as const,
  database: process.env.POSTGRES_DB,
  host: process.env.POSTGRES_HOST,
  port: process.env.POSTGRES_PORT ? Number(process.env.POSTGRES_PORT) : 5432,
  username: process.env.POSTGRES_USER,
  password: process.env.POSTGRES_PASSWORD,
  entities: [Investor],
  synchronize: false, // use migrations in prod
  logging: false,
};

const sqliteConfig = {
  type: 'better-sqlite3' as const,
  database: ':memory:',
  entities: [Investor],
  synchronize: true, // auto-create tables in dev
  logging: true,
};

export const AppDataSource = new DataSource(isProd ? postgresConfig : sqliteConfig);
