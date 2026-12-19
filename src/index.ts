import express, { type Express, type Request, type Response } from 'express';
import { handlerReadiness } from './api/readiness.js';
import { middlewareLogResponse } from './middleware/logResponse.js';
import { middlewareMetricsInc } from './middleware/metrics.js';
import { handlerRequestsCount, handlerResetRequestsCount } from './api/requestsCount.js';


function main() {
    const app: Express = express();
    const PORT = 8080;

    app.use(middlewareLogResponse);
    app.use("/app", middlewareMetricsInc, express.static("./src/app"));
    app.get("/api/healthz", handlerReadiness);
    app.get("/admin/metrics", handlerRequestsCount);
    app.get("/admin/reset", handlerResetRequestsCount);

    app.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}`);
    });
}

main();