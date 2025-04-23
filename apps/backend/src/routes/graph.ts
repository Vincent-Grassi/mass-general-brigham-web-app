import express, { Router, Request, Response } from 'express';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();

router.get('/chestnut1', async (req: Request, res: Response) => {
    try {
        const nodes = await PrismaClient.nodes.findMany({
            where: {
                floor: 1,
                building: 'chestnut',
            },
        });

        if (nodes.length === 0) {
            console.log('No nodes');
            res.sendStatus(404);
            return;
        }

        res.status(200).send(nodes);
    } catch (error) {
        console.error('Error fetching nodes:', error);
        res.sendStatus(500);
    }
});

router.get('/chestnut2', async (req: Request, res: Response) => {
    try {
        const nodes = await PrismaClient.nodes.findMany({
            where: {
                floor: 2,
                building: 'chestnut',
            },
        });

        if (nodes.length === 0) {
            console.log('No nodes');
            res.sendStatus(404);
            return;
        }

        res.status(200).send(nodes);
    } catch (error) {
        console.error('Error fetching nodes:', error);
        res.sendStatus(500);
    }
});

router.get('/chestnut3', async (req: Request, res: Response) => {
    try {
        const nodes = await PrismaClient.nodes.findMany({
            where: {
                floor: 3,
                building: 'chestnut',
            },
        });

        if (nodes.length === 0) {
            console.log('No nodes');
            res.sendStatus(404);
            return;
        }

        res.status(200).send(nodes);
    } catch (error) {
        console.error('Error fetching nodes:', error);
        res.sendStatus(500);
    }
});

router.get('/chestnut', async (req: Request, res: Response) => {
    try {
        const nodes = await PrismaClient.nodes.findMany({
            where: {
                building: 'chestnut',
            },
        });

        if (nodes.length === 0) {
            console.log('No nodes');
            res.sendStatus(404);
            return;
        }

        res.status(200).send(nodes);
    } catch (error) {
        console.error('Error fetching nodes:', error);
        res.sendStatus(500);
    }
});

router.get('/chestnutEdges', async (req: Request, res: Response) => {
    try {
        const edges = await PrismaClient.edges.findMany({
            where: {
                originBuilding: 'chestnut',
            },
        });

        if (edges.length === 0) {
            console.log('No edges');
            res.sendStatus(200);
            return;
        }

        res.status(200).send(edges);
    } catch (error) {
        console.error('Error fetching edges:', error);
        res.sendStatus(500);
    }
});

router.get('/chestnutNode', async (req: Request, res: Response) => {
    try {
        const id = req.query.id as string;
        const node = await PrismaClient.nodes.findUnique({
            where: { id_building: { id: id, building: 'chestnut' } },
        });
        if (!node) {
            res.status(201).send(node);
            return;
        }
        res.status(200).send(node);
    } catch (error) {
        res.status(404).send(null);
    }
});

router.get('/patriot', async (req: Request, res: Response) => {
    try {
        const nodes = await PrismaClient.nodes.findMany({
            where: {
                building: 'patriot',
            },
        });

        if (nodes.length === 0) {
            console.log('No nodes');
            res.sendStatus(404);
            return;
        }

        res.status(200).send(nodes);
    } catch (error) {
        console.error('Error fetching nodes:', error);
        res.sendStatus(500);
    }
});

router.get('/patriot1', async (req: Request, res: Response) => {
    try {
        const nodes = await PrismaClient.nodes.findMany({
            where: {
                floor: 1,
                building: 'patriot',
            },
        });

        if (nodes.length === 0) {
            console.log('No nodes');
            res.sendStatus(404);
            return;
        }

        res.status(200).send(nodes);
    } catch (error) {
        console.error('Error fetching nodes:', error);
        res.sendStatus(500);
    }
});

router.get('/patriot3', async (req: Request, res: Response) => {
    try {
        const nodes = await PrismaClient.nodes.findMany({
            where: {
                floor: 3,
                building: 'patriot',
            },
        });

        if (nodes.length === 0) {
            console.log('No nodes');
            res.sendStatus(404);
            return;
        }

        res.status(200).send(nodes);
    } catch (error) {
        console.error('Error fetching nodes:', error);
        res.sendStatus(500);
    }
});

router.get('/patriot4', async (req: Request, res: Response) => {
    try {
        const nodes = await PrismaClient.nodes.findMany({
            where: {
                floor: 4,
                building: 'patriot',
            },
        });

        if (nodes.length === 0) {
            console.log('No nodes');
            res.sendStatus(404);
            return;
        }

        res.status(200).send(nodes);
    } catch (error) {
        console.error('Error fetching nodes:', error);
        res.sendStatus(500);
    }
});

router.get('/patriotEdges', async (req: Request, res: Response) => {
    try {
        const edges = await PrismaClient.edges.findMany({
            where: {
                originBuilding: 'patriot',
            },
        });

        if (edges.length === 0) {
            console.log('No edges');
            res.sendStatus(200);
            return;
        }

        res.status(200).send(edges);
    } catch (error) {
        console.error('Error fetching edges:', error);
        res.sendStatus(500);
    }
});

router.get('/faulkner1', async (req: Request, res: Response) => {
    try {
        const nodes = await PrismaClient.nodes.findMany({
            where: {
                floor: 1,
                building: 'faulkner',
            },
        });

        if (nodes.length === 0) {
            console.log('No nodes');
            res.sendStatus(404);
            return;
        }

        res.status(200).send(nodes);
    } catch (error) {
        console.error('Error fetching nodes:', error);
        res.sendStatus(500);
    }
});

router.get('/faulknerEdges', async (req: Request, res: Response) => {
    try {
        const edges = await PrismaClient.edges.findMany({
            where: {
                originBuilding: 'faulkner',
            },
        });

        if (edges.length === 0) {
            console.log('No edges');
            res.sendStatus(200);
            return;
        }

        res.status(200).send(edges);
    } catch (error) {
        console.error('Error fetching edges:', error);
        res.sendStatus(500);
    }
});

export default router;
