import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.use((req: Request, res: Response, next: Function) => {
    res.setHeader('Content-Type', 'application/json');
    next();
});

router.get('/', async function (req: Request, res: Response) {
    // Fetch the latest score from database
    const requests = await PrismaClient.serviceReq.findMany({
        include: {
            employee: true,
            languageInterpreter: true,
            security: true,
            sanitation: true,
            maintenance: true,
        },
    });

    console.log(requests);
    // If the score doesn't exist
    if (requests == null) {
        // Log that (it's a problem)
        console.error('No langInters found in database!');
        res.sendStatus(204); // Send HTTP code 204 (no data)
    } else {
        // Otherwise, send the score
        res.json(requests);
    }
});

router.post('/', async function (req: Request, res: Response) {
    {
        const langInters: Prisma.ServiceReqCreateInput = req.body;
        try {
            console.log('await step');
            console.log(req.body);
            await PrismaClient.serviceReq.create({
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
