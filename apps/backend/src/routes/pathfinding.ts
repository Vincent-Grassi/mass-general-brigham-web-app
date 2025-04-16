import { Graph } from '../features/pathfindingGraph.ts';
import { PathfindingNode } from '../features/pathfindingNode.ts';
import PrismaClient from '../bin/prisma-client.ts';
import express, { Router, Request, Response } from 'express';
const router: Router = express.Router();

const chestnutGraph = new Graph();
const patriotGraph = new Graph();

async function buildGraph(building: string) {
    const nodes = await PrismaClient.nodes.findMany({
        where: {
            building: building,
        },
    });

    const edges = await PrismaClient.edges.findMany({
        where: {
            originBuilding: building,
        },
    });

    for (const node of nodes) {
        const newNode = new PathfindingNode(
            node.id,
            node.latitude,
            node.longitude,
            node.floor,
            node.building,
            node.outside,
            node.type
        );
        switch (building) {
            case 'chestnut':
                chestnutGraph.add_node(newNode);
                break;
            case 'patriot':
                patriotGraph.add_node(newNode);
                break;
        }
        for (const edge of edges) {
            if (edge.originID == node.id || edge.destinationID == node.id) {
                switch (building) {
                    case 'chestnut':
                        chestnutGraph.add_edge(edge.originID, edge.destinationID);
                        break;
                    case 'patriot':
                        patriotGraph.add_edge(edge.originID, edge.destinationID);
                        break;
                }
            }
        }
    }
}

buildGraph('chestnut').catch(console.error);
buildGraph('patriot').catch(console.error);
console.log(chestnutGraph);

router.get('/chestnutPath', async (req: Request, res: Response) => {
    console.log(chestnutGraph);
    try {
        const points = req.query.nodes as string[];
        console.log(points);
        const path = chestnutGraph.find_path(points[0], points[1]);
        console.log(path);
        for (let i = 1; i < points.length; i++) {
            path.push(...chestnutGraph.find_path(points[i], points[i + 1]));
        }
        res.send(path);
    } catch (error) {
        console.error('Error fetching finding path:', error);
        res.sendStatus(500);
    }
});

router.get('/patriotPath', async (req: Request, res: Response) => {
    try {
        const points = req.query.nodes as string[];
        console.log(points);
        const path = patriotGraph.find_path(points[0], points[1]);
        console.log(path);
        for (let i = 1; i < points.length; i++) {
            path.push(...patriotGraph.find_path(points[i], points[i + 1]));
        }
        res.send(path);
    } catch (error) {
        console.error('Error fetching finding path:', error);
        res.sendStatus(500);
    }
});

export default router;
