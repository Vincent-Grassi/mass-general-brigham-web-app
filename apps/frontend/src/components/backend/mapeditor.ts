import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';

interface Node {
    id: string;
    latitude: number;
    longitude: number;
    floor: number;
    building: string;
    outside: boolean;
    type?: string;
    aliases?: string[];
}

interface Edge {
    originID: string;
    originBuilding: string;
    destinationID: string;
    destinationBuilding: string;
}

export async function updateNodes(nodes: Node[]) {
    console.log('response is abt to log');
    const response = await axios.post(API_ROUTES.MAPEDITOR + '/nodes', nodes);
    console.log(response);
}

export async function updateEdges(edges: Edge[]) {
    const response = await axios.post(API_ROUTES.MAPEDITOR + '/edges', edges);
}
