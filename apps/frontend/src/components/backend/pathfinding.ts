import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';
import { PathfindingNode } from 'common/src/pathfindingNode.ts';

export async function fetchPath(nodes: string[], algo: string, building: string) {
    try {
        const response = await axios.get(API_ROUTES.PATHFINDING + '/path', {
            params: { nodes, algo, building },
        });
        console.log('Fetched path:', response.data);
        const path = response.data.path.map((node: PathfindingNode) => {});
        return response.data;
    } catch (error) {
        console.error('Error fetching path', error);
    }
}
