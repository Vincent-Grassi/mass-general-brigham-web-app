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
        } catch (error) {
            console.log('failed to save form', error);
            res.sendStatus(400);
            return;
        }

        res.sendStatus(200);
    }
});

router.delete('/:id', async (req: Request, res: Response) => {
    try {
        const requestID = parseInt(req.params.id, 10);
        const deletedRecord = await PrismaClient.serviceReq.delete({
            where: { id: requestID },
        });
        res.status(200).json({ message: 'Record deleted successfully', data: deletedRecord });
    } catch (error: any) {
        console.log('Error deleting record:', error);
        res.sendStatus(400);
        return;
    }
});

export default router;
