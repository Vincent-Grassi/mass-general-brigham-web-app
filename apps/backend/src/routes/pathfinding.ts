import { Graph } from '../features/pathfindingGraph.ts';
import { PathfindingNode } from '../features/pathfindingNode.ts';
import PrismaClient from '../bin/prisma-client.ts';
import express, { Router, Request, Response } from 'express';
const router: Router = express.Router();

const chestnutGraph = new Graph();
const patriotGraph = new Graph();
const faulknerGraph = new Graph();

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
                console.log(newNode);
                break;
            case 'faulkner':
                faulknerGraph.add_node(newNode);
                break;
        }
        // for (const edge of edges) {
        //     if (edge.originID == node.id || edge.destinationID == node.id) {
        //         switch (building) {
        //             case 'chestnut':
        //                 chestnutGraph.add_edge(edge.originID, edge.destinationID);
        //                 break;
        //             case 'patriot':
        //                 patriotGraph.add_edge(edge.originID, edge.destinationID);
        //                 break;
        //             case 'faulkner':
        //                 faulknerGraph.add_edge(edge.originID, edge.destinationID);
        //                 break;
        //         }
        //     }
        // }
    }
    for (const edge of edges) {
        if (edge.originBuilding == building) {
            switch (building) {
                case 'chestnut':
                    chestnutGraph.add_edge(edge.originID, edge.destinationID);
                    chestnutGraph.add_edge(edge.originID, edge.destinationID);
                    break;
                case 'patriot':
                    patriotGraph.add_edge(edge.originID, edge.destinationID);
                    patriotGraph.add_edge(edge.destinationID, edge.originID);
                    console.log('Edge', edge.originID, edge.destinationID);
                    break;
                case 'faulkner':
                    faulknerGraph.add_edge(edge.originID, edge.destinationID);
                    faulknerGraph.add_edge(edge.destinationID, edge.originID);
                    break;
            }
        }
    }
}

function ConvertToDistance(
    latOrigin: number,
    lngOrigin: number,
    latDestination: number,
    lngDestination: number
) {
    const toRadians = (deg: number) => deg * (Math.PI / 180);

    const R = 6371008.7714;
    const latDelta = toRadians(latDestination - latOrigin);
    const lngDelta = toRadians(lngDestination - lngOrigin);
    const sin2ofDeltaLatOver2 = Math.sin(latDelta / 2) ** 2;
    const sin2ofDeltaLngOver2 = Math.sin(lngDelta / 2) ** 2;
    const preArcSin =
        sin2ofDeltaLatOver2 +
        Math.cos(toRadians(latOrigin)) * Math.cos(toRadians(latDestination)) * sin2ofDeltaLngOver2;
    return 2 * R * Math.asin(Math.sqrt(preArcSin));
}

function getDirection(changeLat: number, changeLng: number): string {
    const angle = Math.atan2(changeLat, changeLng) * (180 / Math.PI); // compass-style angle

    switch (true) {
        case angle >= -22.5 && angle < 22.5:
            return 'East';
        case angle >= 22.5 && angle < 67.5:
            return 'Northeast';
        case angle >= 67.5 && angle < 112.5:
            return 'North';
        case angle >= 112.5 && angle < 157.5:
            return 'Northwest';
        case angle >= 157.5 || angle < -157.5:
            return 'West';
        case angle >= -157.5 && angle < -112.5:
            return 'Southwest';
        case angle >= -112.5 && angle < -67.5:
            return 'South';
        case angle >= -67.5 && angle < -22.5:
            return 'Southeast';
    }

    return '';
}

function getRelativeDirection(current: string, before: string): string {
    const directions = [
        'North',
        'Northeast',
        'East',
        'Southeast',
        'South',
        'Southwest',
        'West',
        'Northwest',
    ];

    const currentIndex = directions.indexOf(current);
    const lastIndex = directions.indexOf(before);
    const diff = (currentIndex - lastIndex + directions.length) % directions.length;
    switch (true) {
        case diff === 0:
            return 'Move forward';
        case diff <= 3:
            return `Turn right ${45 * diff}degrees and walk`;
        case diff === 4:
            return 'Turn behind and walk';
        case diff >= 5:
            return `Turn left ${45 * (directions.length - diff)} degrees and walk`;
        default:
            return 'unknown';
    }
}

function pathToDirections(paths: number[][], initialDirection: string) {
    const directions: [string, number, string][] = [];
    directions.push([
        initialDirection,
        Math.round(ConvertToDistance(paths[0][0], paths[0][1], paths[1][0], paths[1][1])),
        getDirection(paths[0][0] - paths[1][0], paths[0][1] - paths[1][1]),
    ]);
    for (let i = 1; i < paths.length - 1; i++) {
        const changeLat = paths[i][0] - paths[i + 1][0];
        const changeLng = paths[i][1] - paths[i + 1][1];
        if (changeLat == 0 && changeLng == 0) {
            directions.push(['Use the elevator', 0, directions[i - 1][2]]);
            continue;
        }

        let facing = getDirection(changeLat, changeLng);

        directions.push([
            getRelativeDirection(facing, directions[i - 1][2]),
            Math.round(
                ConvertToDistance(paths[i][0], paths[i][1], paths[i + 1][0], paths[i + 1][1])
            ),
            facing,
        ]);
    }

    directions.push(['Destination ', 0, '']);

    return directions;
}

async function check_stair_elevator(point: string, building: string) {
    const node = await PrismaClient.nodes.findUnique({
        where: {
            id_building: {
                id: point,
                building: building,
            },
        },
    });
    if (!node) {
        return false;
    }
    if (node.type == 'elevator' || node.type == 'stairs') {
        console.log('elevator', node);
        return true;
    } else {
        return false;
    }
}

router.get('/chestnutPath', async (req: Request, res: Response) => {
    buildGraph('chestnut').catch(console.error);

    console.log(chestnutGraph);
    try {
        const points = req.query.nodes as string[];
        const algo = req.query.algo as string;
        chestnutGraph.setPathfindingStrategy(algo);
        console.log(points);
        const path = chestnutGraph.find_path(points[0], points[1]);
        console.log(path);
        for (let i = 1; i < points.length - 1; i++) {
            if (await check_stair_elevator(points[i], 'chestnut')) {
                console.log('did not pop', points[i]);
            } else {
                // path.pop();
            }
            path.push(...chestnutGraph.find_path(points[i], points[i + 1]));
        }
        const direction = pathToDirections(path, 'forward');
        console.log(path);

        res.send({ path: path, direction: direction });
    } catch (error) {
        console.error('Error fetching finding path:', error);
        res.sendStatus(500);
    }
});

router.get('/patriotPath', async (req: Request, res: Response) => {
    buildGraph('patriot').catch(console.error);
    // console.log('Graph', patriotGraph);

    try {
        const points = req.query.nodes as string[];
        const algo = req.query.algo as string;
        patriotGraph.setPathfindingStrategy(algo);
        console.log(points);
        const path = patriotGraph.find_path(points[0], points[1]);
        console.log('First Path', path);
        for (let i = 1; i < points.length - 1; i++) {
            if (await check_stair_elevator(points[i], 'patriot')) {
                console.log('did not pop', points[i]);
            } else {
            }
            path.push(...patriotGraph.find_path(points[i], points[i + 1]));
        }
        console.log('Final Path', path);
        const direction = pathToDirections(path, 'forward');
        res.send({ path: path, direction: direction });
    } catch (error) {
        console.error('Error fetching finding path:', error);
        res.sendStatus(500);
    }
});

router.get('/faulknerPath', async (req: Request, res: Response) => {
    console.log('Faulkner nodes:', faulknerGraph.getNodes());
    console.log('Faulkner edges:', faulknerGraph.getEdges());
    buildGraph('faulkner').catch(console.error);

    try {
        const points = req.query.nodes as string[];
        const algo = req.query.algo as string;
        faulknerGraph.setPathfindingStrategy(algo);
        console.log('FAULK POINTs', points);
        let path = faulknerGraph.find_path(points[0], points[1]);
        console.log('FAULK PATH', path);
        console.log('FAULK POINT LEN', points.length);
        for (let i = 1; i < points.length - 1; i++) {
            console.log('I:', i);
            if (await check_stair_elevator(points[i], 'faulkner')) {
                console.log('did not pop', points[i]);
            } else {
            }
            path = [...path, ...faulknerGraph.find_path(points[i], points[i + 1])];
            console.log('added', faulknerGraph.find_path(points[i], points[i + 1]));
            console.log(path);
        }
        const direction = pathToDirections(path, 'forward');
        res.send({ path: path, direction: direction });
    } catch (error) {
        console.error('Error fetching finding path:', error);
        res.sendStatus(500);
    }
});

export default router;
