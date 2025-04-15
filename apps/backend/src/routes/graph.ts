import express, { Router, Request, Response } from 'express';
import { Prisma } from 'database';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.get('/', async (req: Request, res: Response) => {
    try {
        const nodes = await PrismaClient.nodes.findMany({
            where: {
                floor: 1,
                building: 'chestnut',
            },
            include: {
                EdgesTo: true,
            },
        });

        console.log('Nodes fetched:', nodes);

        if (!nodes || nodes.length === 0) {
            console.log('No nodes');
            return res.sendStatus(404);
        }

        res.status(200).send(nodes);
    } catch (error) {
        res.sendStatus(500);
    }
});

export default router;
