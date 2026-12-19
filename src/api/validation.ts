import { type Request, type Response } from 'express';

export function handlerLenValidation(req: Request, res: Response): void {
    type reqBody = {
        body: string;
    };

    let body = "";

    req.on("data", (chunk) => {
        body += chunk;
    });

    req.on("end", () => {
        try {
            const parsedBody: reqBody = JSON.parse(body);

            if (parsedBody.body.length > 140) {
                res.status(400).send({
                    "error": "Chirp is too long"
                })
            }

            res.send({
                "valid": true
            });
        } catch (error) {
            res.status(400).send({
                "error": "Invalid JSON"
            });
        }
    });
}