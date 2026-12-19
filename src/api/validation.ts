import { type Request, type Response } from 'express';

export function handlerLenValidation(req: Request, res: Response): void {
    type parameters = {
        body: string;
    };

    const params: parameters = req.body;

    if (params.body.length > 140) {
        res.status(400).send({
            "error": "Chirp is too long"
        });
        return;
    }

    res.send({
        "valid": true
    });
}