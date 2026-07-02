"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppDataSource = void 0;
const typeorm_1 = require("typeorm");
const Investor_1 = require("./entity/Investor");
const isProd = process.env.NODE_ENV === 'production';
const postgresConfig = {
    type: 'postgres',
    database: process.env.POSTGRES_DB,
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT ? Number(process.env.POSTGRES_PORT) : 5432,
    username: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    entities: [Investor_1.Investor],
    synchronize: false, // use migrations in prod
    logging: false,
};
const sqliteConfig = {
    type: 'better-sqlite3',
    database: ':memory:',
    entities: [Investor_1.Investor],
    synchronize: true, // auto-create tables in dev
    logging: true,
};
exports.AppDataSource = new typeorm_1.DataSource(isProd ? postgresConfig : sqliteConfig);
