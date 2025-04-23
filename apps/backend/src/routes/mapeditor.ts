import express, { Router, Request, Response } from 'express';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.use((req: Request, res: Response, next: Function) => {
    res.setHeader('Content-Type', 'application/json');
    next();
});

interface Node {
    id: string;
    latitude: number;
    longitude: number;
    floor: number;
    building: string;
    is_outside: boolean;
    node_type?: string;
}

interface Edge {
    originID: string;
    originBuilding: string;
    destinationID: string;
    destinationBuilding: string;
}
router.post('/edges', async function (req: Request, res: Response) {
    {
        const edges = req.body;
        await PrismaClient.edges.deleteMany({
            where: {
                originBuilding: edges[0].originBuilding,
            },
        });
        await Promise.all(
            edges.map(
                (edge: {
                    originID: string;
                    originBuilding: string;
                    destinationID: string;
                    destinationBuilding: string;
                }) =>
                    PrismaClient.edges.upsert({
                        where: {
                            originID_originBuilding_destinationID_destinationBuilding: {
                                originID: edge.originID,
                                originBuilding: edge.originBuilding,
                                destinationID: edge.destinationID,
                                destinationBuilding: edge.destinationBuilding,
                            },
                        },
                        update: {
                            originID: edge.originID,
                            originBuilding: edge.originBuilding,
                            destinationID: edge.destinationID,
                            destinationBuilding: edge.destinationBuilding,
                        },
                        create: {
                            originID: edge.originID,
                            originBuilding: edge.originBuilding,
                            destinationID: edge.destinationID,
                            destinationBuilding: edge.destinationBuilding,
                        },
                    })
            )
        );
        res.sendStatus(200);
    }
});
router.post('/nodes', async function (req: Request, res: Response) {
    {
        const nodes = req.body;
        await PrismaClient.edges.deleteMany({
            where: {
                originBuilding: nodes[0].building,
            },
        });
        await PrismaClient.nodes.deleteMany({
            where: {
                building: nodes[0].building,
                floor: nodes[0].floor,
            },
        });
        console.log('mapeditror req', req.body);
        await Promise.all(
            nodes.map(
                (node: {
                    building: string;
                    id: string;
                    latitude: number;
                    longitude: number;
                    floor: number;
                    is_outside: boolean;
                    node_type: string;
                }) =>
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
                            outside: node.is_outside,
                            type: node.node_type,
                        },
                        create: {
                            id: node.id,
                            building: node.building,
                            latitude: node.latitude,
                            longitude: node.longitude,
                            floor: node.floor,
                            outside: node.is_outside,
                            type: node.node_type,
                        },
                    })
            )
        );

        res.sendStatus(200);
    }
});

export default router;
