import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';

interface NodeInput {
    id: number;
    building: string;
    latitude: number;
    longitude: number;
    floor: number;
    outside: boolean;
    type: string;
}

export async function updateNodes(nodes: NodeInput[]) {
    await axios.post(API_ROUTES.GRAPH + '/patriot4', nodes);
}
