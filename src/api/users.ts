import { type Request, type Response } from 'express';
import { BadRequestError } from './errors.js';
import { z } from "zod";
import { createUser } from '../db/queries/users.js';

export async function handlerUsers(req: Request, res: Response): Promise<void> {
    const userSchema = z.object({
        email: z.string().email(),
    });

    const result = userSchema.safeParse(req.body);
    if (!result.success) {
        throw new BadRequestError("Invalid email");
    }
    const email = result.data.email;

    const user = await createUser({ email });
    if (!user) {
        throw new Error("Could not create user");
    }

    res.status(201).json({
        id: user.id,
        email: user.email,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
    });
}