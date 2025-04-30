import { Graph } from '../features/pathfindingGraph.ts';
import { PathfindingNode } from 'common/src/pathfindingNode.ts';
import PrismaClient from '../bin/prisma-client.ts';
import express, { Router, Request, Response } from 'express';
const router: Router = express.Router();

let graph: Graph;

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
    graph = new Graph();

    nodes.map((node) => {
        graph.add_node(
            new PathfindingNode(
                node.id,
                node.latitude,
                node.longitude,
                node.floor,
                node.building,
                node.outside,
                node.type
            )
        );
    });
    edges.map((edge) => {
        graph.add_edge(edge.originID, edge.destinationID, true);
    });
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

function pathToDirections(paths: PathfindingNode[], initialDirection: string) {
    const directions: [string, number, string][] = [];
    directions.push([
        initialDirection,
        Math.round(
            ConvertToDistance(
                paths[0].getLatitude(),
                paths[0].getLongitude(),
                paths[1].getLatitude(),
                paths[1].getLongitude()
            )
        ),
        getDirection(
            paths[0].getLatitude() - paths[1].getLatitude(),
            paths[0].getLongitude() - paths[1].getLongitude()
        ),
    ]);
    for (let i = 1; i < paths.length - 1; i++) {
        const changeLat = paths[i].getLatitude() - paths[i + 1].getLatitude();
        const changeLng = paths[i].getLongitude() - paths[i + 1].getLongitude();
        if (changeLat == 0 && changeLng == 0) {
            directions.push(['Use the elevator', 0, directions[i - 1][2]]);
            continue;
        }

        let facing = getDirection(changeLat, changeLng);

        directions.push([
            getRelativeDirection(facing, directions[i - 1][2]),
            Math.round(
                ConvertToDistance(
                    paths[i].getLatitude(),
                    paths[i].getLongitude(),
                    paths[i + 1].getLatitude(),
                    paths[i + 1].getLongitude()
                )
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

router.get('/path', async (req: Request, res: Response) => {
    const points = req.query.nodes as string[];
    const algo = req.query.algo as string;
    const building = req.query.building as string;
    await buildGraph(building).catch(console.error);
    try {
        graph.setPathfindingStrategy(algo);
        let path = graph.find_path(points[0], points[1]);
        for (let i = 1; i < points.length - 1; i++) {
            if (await check_stair_elevator(points[i], building)) {
                console.log('did not pop', points[i]);
            } else {
                path.pop();
            }
            path.push(...graph.find_path(points[i], points[i + 1]));
        }
        console.log('path params', points);
        console.log(path);
        const direction = pathToDirections(path, 'Move forward');
        res.send({ path: path, direction: direction });
    } catch (error) {
        console.error('Error fetching finding path:', error);
        res.sendStatus(500);
    }
});

export default router;
