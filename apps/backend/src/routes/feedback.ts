import express, { Router, Request, Response } from 'express';
import PrismaClient from '../bin/prisma-client.ts';

const router: Router = express.Router();

router.use((req: Request, res: Response, next: Function) => {
    res.setHeader('Content-Type', 'application/json');
    next();
});

router.post('/', async function (req: Request, res: Response) {
    const { rating, comments } = req.body;

    try {
        const createdRating = await PrismaClient.feedback.create({
            data: {
                rating,
                comments,
            },
        });
        console.log('Feedback saved:', createdRating);
        res.status(200).json(createdRating);
    } catch (err) {
        console.error('Could not save feedback.', err);
        res.sendStatus(400);
    }
});

router.get('/', async (req: Request, res: Response) => {
    try {
        const feedback = await PrismaClient.feedback.findMany();
        res.status(200).json(feedback);
    } catch (err) {
        console.error('Error getting feedback', err);
        res.sendStatus(400);
    }
});

export default router;
