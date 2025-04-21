import express, { Router, Request, Response } from 'express';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.use((req: Request, res: Response, next: Function) => {
    res.setHeader('Content-Type', 'application/json');
    next();
});

interface NodeInput {
    id: number;
    building: string;
    latitude: number;
    longitude: number;
    floor: number;
    outside: boolean;
    type: string;
}

router.post('/', async function (req: Request<{}, {}, NodeInput[]>, res: Response) {
    {
        const nodes = req.body;
        await Promise.all(
            nodes.map((node) =>
                PrismaClient.nodes.upsert({
                    where: {
                        id_building: {
                            building: node.building,
                            id: node.id,
                        },
                    },
                    update: {
                        latitude: node.latitude,
                        longitude: node.longitude,
                        floor: node.floor,
                        outside: node.outside,
                        type: node.type,
                    },
                    create: {
                        id: node.id,
                        building: node.building,
                        latitude: node.latitude,
                        longitude: node.longitude,
                        floor: node.floor,
                        outside: node.outside,
                        type: node.type,
                    },
                })
            )
        );

        res.sendStatus(200);
    }
});
