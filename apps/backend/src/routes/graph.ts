import express, { Router, Request, Response } from 'express';
import PrismaClient from '../bin/prisma-client';

const router: Router = express.Router();
router.get('/nodesOfBuildingFloor', async (req: Request, res: Response) => {
    try {
        const floor = Number(req.query.floor);
        const building = String(req.query.building);
        const nodes = await PrismaClient.nodes.findMany({
            where: {
                floor: floor,
                building: building,
            },
        });
        if (nodes.length === 0) {
            console.log('No nodes found');
            res.status(404).end();
            return;
        }
        // res.sendStatus(200).send(nodes);
        res.status(200).send(nodes);
    } catch (err) {
        console.log(err);
        res.status(500);
    }
});

router.get('/nodesOfBuilding', async (req: Request, res: Response) => {
    try {
        const building = String(req.query.building);
        const nodes = await PrismaClient.nodes.findMany({
            where: {
                building: building,
            },
        });
        if (nodes.length === 0) {
            console.log('No nodes found');
            res.status(404).end();
            return;
        }
        // res.sendStatus(200).send(nodes);
        res.status(200).send(nodes);
    } catch (err) {
        console.log(err);
        res.status(500);
    }
});
router.get('/DepartmentOfBuilding', async (req: Request, res: Response) => {
    try {
        const building = String(req.query.building);
        const department = String(req.query.department);
        const node = await PrismaClient.nodes.findFirst({
            where: {
                building: building,
                aliases: {
                    has: department,
                },
            },
        });
        if (!node) {
            console.log('No Node found');
            res.sendStatus(200);
            return;
        }
        res.status(200).send(node);
    } catch (err) {
        console.log(err);
        res.status(500);
    }
});

router.get('/Edges', async (req: Request, res: Response) => {
    try {
        const building = String(req.query.building);
        const edges = await PrismaClient.edges.findMany({
            where: {
                originBuilding: building,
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
