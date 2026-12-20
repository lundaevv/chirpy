import { type Request, type Response } from 'express';
import { config } from '../config.js';

export function handlerRequestsCount(req: Request, res: Response): void {
    const requestsCount = config.api.fileServerHits;
    res.set("Content-Type", "text/html; charset=utf-8");
    res.send(
        `<html>
            <body>
                <h1>Welcome, Chirpy Admin</h1>
                <p>Chirpy has been visited ${requestsCount} times!</p>
            </body>
        </html>`
    );
}

export function handlerResetRequestsCount(req: Request, res: Response): void {
    config.api.fileServerHits = 0;
    const requestsCount = config.api.fileServerHits;
    res.set("Content-Type", "text/plain; charset=utf-8");
    res.send(`Hits: ${requestsCount}`);
}