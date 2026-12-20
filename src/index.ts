import express, { type Express, type Request, type Response } from 'express';
import { handlerReadiness } from './api/readiness.js';
import { middlewareLogResponse } from './middleware/logResponse.js';
import { middlewareMetricsInc } from './middleware/metrics.js';
import { handlerRequestsCount, handlerResetRequestsCount } from './api/requestsCount.js';
import { handlerLenValidation } from './api/validation.js';
import { errorHandler } from './middleware/error.js';


function main() {
    const app: Express = express();
    const PORT = 8080;

    app.use(middlewareLogResponse);
    app.use(express.json());
    app.use("/app", middlewareMetricsInc, express.static("./src/app"));
    app.get("/api/healthz", handlerReadiness);
    app.get("/admin/metrics", handlerRequestsCount);
    app.post("/admin/reset", handlerResetRequestsCount);
    app.post("/api/validate_chirp", handlerLenValidation);

    app.use(errorHandler);

    app.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}`);
    });
}

main();