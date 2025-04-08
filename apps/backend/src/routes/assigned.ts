import express, { Router, Request, Response } from 'express';
import prisma from '../bin/prisma-client';
import * as console from 'node:console'; // Assumes this exports an instantiated PrismaClient

const router: Router = express.Router();

router.get('/', async (req: Request, res: Response): Promise<void> => {
    try {
        const requests = await prisma.serviceRequest.findMany({
            where: {
                employeeID: { not: null },
            },
        });
        console.log(requests);
        if (requests.length === 0) {
            res.status(404).send('No service request found with an assigned employee');
            return;
        }
        res.status(200).json(requests);
    } catch (err) {
        console.error('Error retrieving service requests:', err);
        res.sendStatus(404);
    }
});

export default router;
