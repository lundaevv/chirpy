import { config } from "../config.js";
import type { NextFunction, Request, Response } from "express";

export function middlewareMetricsInc(
    req: Request,
    res: Response,
    next: NextFunction,
) {
    config.api.fileServerHits++;
    next();
}
