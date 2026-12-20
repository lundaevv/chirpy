process.loadEnvFile();

type APIConfig = {
    fileServerHits: number;
    dbURL: string;
};

export const config: APIConfig = {
    fileServerHits: 0,
    dbURL: envOrThrow("DB_URL"),
}

function envOrThrow(key: string): string {
    const value = process.env[key];
    if (value === undefined) {
        throw new Error(`error: Missing ${key} .env variable!`);
    }
    return value;
}