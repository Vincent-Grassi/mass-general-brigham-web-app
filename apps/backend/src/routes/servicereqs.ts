import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.get('/', async function (req: Request, res: Response) {
    // Fetch the latest score from database
    const langInters = await PrismaClient.serviceRequest.findMany();

    console.log(langInters);
    // If the score doesn't exist
    if (langInters == null) {
        // Log that (it's a problem)
        console.error('No langInters found in database!');
        res.sendStatus(204); // Send HTTP code 204 (no data)
    } else {
        // Otherwise, send the score
        res.send(langInters);
    }
});

router.post('/', async function (req: Request, res: Response) {
    {
        const langInters: Prisma.ServiceRequestCreateInput = req.body;
        try {
            console.log('await step');
            console.log(req.body);
            await PrismaClient.serviceRequest.create({
                data: langInters,
            });
            console.log('saved form');
        } catch (err) {
            console.log('failed to save form', err);
            res.sendStatus(400);
            return;
        }

        res.sendStatus(200);
    }
});

export default router;
