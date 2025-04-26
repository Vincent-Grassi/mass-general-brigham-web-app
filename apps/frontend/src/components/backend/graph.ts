import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';

export async function getNodes(building: string) {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/nodesOfBuilding', {
            params: { building: building },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching nodes:', error);
    }
}

export async function getNodesByBuilding(building: string, floor: number) {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/nodesOfBuildingFloor', {
            params: { building: building, floor: floor },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching nodes:', error);
    }
}

export async function getEdges(building: string) {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/Edges', {
            params: { building: building },
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching edges:', error);
    }
}
