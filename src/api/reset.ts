import { type Request, type Response } from 'express';
import { config } from '../config.js';
import { ForbiddenError } from './errors.js';
import { deleteAllUsers } from '../db/queries/users.js';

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

export async function handlerReset(req: Request, res: Response): Promise<void> {
    if (config.api.platform !== "dev") {
        throw new ForbiddenError("Reset is only allowed in dev environment.");
    }

    await deleteAllUsers();
    
    config.api.fileServerHits = 0;
    const requestsCount = config.api.fileServerHits;
    res.set("Content-Type", "text/plain; charset=utf-8");
    res.send(`Hits: ${requestsCount}`);
}