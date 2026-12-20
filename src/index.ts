import express, { type Express } from "express";
import postgres from 'postgres';
import { migrate } from "drizzle-orm/postgres-js/migrator";
import { drizzle } from "drizzle-orm/postgres-js";
import { config } from './config.js';
import { handlerReadiness } from './api/readiness.js';
import { middlewareLogResponse } from './middleware/logResponse.js';
import { middlewareMetricsInc } from './middleware/metrics.js';
import { handlerRequestsCount, handlerReset } from './api/reset.js';
import { handlerLenValidation } from './api/validation.js';
import { errorHandler } from './api/errors.js';
import { handlerUsers } from "./api/users.js";


async function main() {
    const app: Express = express();
    const PORT = config.api.port;

    const migrationClient = postgres(config.db.url, { max: 1 });

    try {
        await migrate(
            drizzle(migrationClient),
            config.db.migrationConfig
        );
    } finally {
        await migrationClient.end();
    }

    app.use(middlewareLogResponse);
    app.use(express.json());
    app.use("/app", middlewareMetricsInc, express.static("./src/app"));
    app.get("/api/healthz", handlerReadiness);
    app.get("/admin/metrics", handlerRequestsCount);
    app.post("/admin/reset", handlerReset);
    app.post("/api/validate_chirp", handlerLenValidation);
    app.post("/api/users", handlerUsers);

    app.use(errorHandler);

    app.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}`);
    });
}

main();
