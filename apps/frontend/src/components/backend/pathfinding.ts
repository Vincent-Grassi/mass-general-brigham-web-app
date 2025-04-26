import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';

export async function fetchPath(nodes: string[], algo: string, building: string) {
    try {
        const response = await axios.get(API_ROUTES.PATHFINDING + '/path', {
            params: { nodes, algo, building },
        });
        console.log('Fetched path:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching path', error);
    }
}
