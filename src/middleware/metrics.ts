import { config } from "../config.js";
import { NextFunction, type Request, type Response } from 'express';

export function middlewareMetricsInc(
    req: Request,
    res: Response,
    next: NextFunction,
) {
    config.fileServerHits++;
    next();
}