import { type Request, type Response } from 'express';
import { BadRequestError } from '../middleware/error.js';

const bannedWords = ["kerfuffle", "sharbert", "fornax"];

export function handlerLenValidation(req: Request, res: Response): void {
    type ValidateChirpParams = {
        body: string;
    };

    const params: ValidateChirpParams = req.body;

    if (typeof params?.body !== "string") {
        throw new BadRequestError("Body must be a string");
    }
    if (params.body.length > 140) {
        throw new BadRequestError("Chirp is too long. Max length is 140");
    }

    const wordArr = params.body.split(" ");

    const cleanedBody = wordArr
        .map((word) => {
            if (bannedWords.includes(word.toLowerCase())) {
                return "****";
            }
            return word;
        })
        .join(" ");

    res.send({ cleanedBody });
}