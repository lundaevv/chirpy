import { type Request, type Response } from 'express';
import { BadRequestError } from '../middleware/error.js';

export function handlerLenValidation(req: Request, res: Response): void {
    type parameters = {
        body: string;
    };

    const params: parameters = req.body;

    if (params.body.length > 140) {
        throw new BadRequestError("Chirp is too long. Max length is 140");
    }

    const wordArr = params.body.split(" ");
    const banned = ["kerfuffle", "sharbert", "fornax"];

    const cleanedBody = wordArr
        .map((word) => {
            if (banned.includes(word.toLowerCase())) {
                return "****";
            }
            return word;
        })
        .join(" ");

    res.send({
        "cleanedBody": cleanedBody
    });
}