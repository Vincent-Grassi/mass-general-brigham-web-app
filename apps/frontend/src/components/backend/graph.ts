import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';

export async function fetchChestnutNodes() {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/chestnut1');
        console.log('Fetched nodes:', response.data);
    } catch (error) {
        console.error('Error fetching nodes:', error);
    }
}
