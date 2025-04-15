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
        console.log('Nodes fetched:', nodes);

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
        console.log('Nodes fetched:', nodes);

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
        console.log('Nodes fetched:', nodes);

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
        console.log('Nodes fetched:', nodes);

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
        console.log('edges fetched:', edges);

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
