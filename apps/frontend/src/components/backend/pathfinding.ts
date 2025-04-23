import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';

export async function fetchChestnutPath(nodes: string[]) {
    try {
        const response = await axios.get(API_ROUTES.PATHFINDING + '/chestnutPath', {
            params: { nodes },
        });
        console.log('Fetched path:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching path', error);
    }
}

export async function fetchPatriotPath(nodes: string[]) {
    try {
        const response = await axios.get(API_ROUTES.PATHFINDING + '/patriotPath', {
            params: { nodes },
        });
        console.log('Fetched path:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching path', error);
    }
}

export async function fetchFaulknerPath(nodes: string[]) {
    try {
        const response = await axios.get(API_ROUTES.PATHFINDING + '/faulknerPath', {
            params: { nodes },
        });
        console.log('Fetched path:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching path', error);
    }
}
