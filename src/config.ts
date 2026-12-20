import type { MigrationConfig } from "drizzle-orm/migrator";

process.loadEnvFile();

type APIConfig = {
    fileServerHits: number;
    port: number;
    platform: string;
};

type DBConfig = {
    url: string;
    migrationConfig: MigrationConfig;
};

type Config = {
    api: APIConfig;
    db: DBConfig;
};

const migrationConfig: MigrationConfig = {
    migrationsFolder: "./src/db/migrations",
};

const port = Number(envOrThrow("PORT"));

if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("Invalid PORT value");
}

export const config: Config = {
    api: {
        fileServerHits: 0,
        port,
        platform: envOrThrow("PLATFORM"),
    },
    db: {
        url: envOrThrow("DB_URL"),
        migrationConfig,
    },
};

function envOrThrow(key: string): string {
    const value = process.env[key];
    if (!value?.trim()) {
        throw new Error(`Missing environment variable ${key}`);
    }

    return value;
}
