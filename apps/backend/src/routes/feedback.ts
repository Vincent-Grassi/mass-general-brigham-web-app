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

router.get('/', async function (req: Request, res: Response) {
    try {
        const ratings = await PrismaClient.feedback.findMany();

        // average for page
        const totalRatings = ratings.length;
        const sumOfRatings = ratings.reduce((sum, rating) => sum + rating.rating, 0);
        const averageRating = totalRatings > 0 ? sumOfRatings / totalRatings : 0;

        console.log('Ratings fetched:', ratings);
        res.json({
            averageRating,
            totalRatings,
            ratings,
        });
    } catch (err) {
        console.error('Error fetching ratings', err);
        res.sendStatus(400);
    }
});

export default router;
