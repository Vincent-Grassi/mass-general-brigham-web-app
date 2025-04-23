import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';

export async function fetchChestnutNodes1() {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/chestnut1');
        console.log('Fetched nodes:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching nodes:', error);
    }
}

export async function fetchChestnutNodes2() {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/chestnut2');
        console.log('Fetched nodes:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching nodes:', error);
    }
}

export async function fetchChestnutNodes3() {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/chestnut3');
        console.log('Fetched nodes:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching nodes:', error);
    }
}

export async function fetchChestnutNodes() {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/chestnut');
        console.log('Fetched nodes:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching nodes:', error);
    }
}

export async function fetchChestnutEdges() {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/chestnutEdges');
        console.log('Fetched edges:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching edges:', error);
    }
}

export async function fetchChestnutNode(id: string) {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/chestnutNode', { params: { id } });
        console.log('Fetched node:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching node', error);
    }
}

export async function fetchPatriotEdges() {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/patriotEdges');
        console.log('Fetched edges:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching edges:', error);
    }
}

export async function fetchPatriotNodes() {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/patriot');
        console.log('Fetched nodes:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching nodes:', error);
    }
}
export async function fetchPatriotNodes1() {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/patriot1');
        console.log('Fetched nodes:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching nodes:', error);
    }
}
export async function fetchPatriotNodes3() {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/patriot3');
        console.log('Fetched nodes:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching nodes:', error);
    }
}
export async function fetchPatriotNodes4() {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/patriot4');
        console.log('Fetched nodes:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching nodes:', error);
    }
}
export async function fetchFaulknerEdges() {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/faulknerEdges');
        console.log('Fetched edges:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching edges:', error);
    }
}
export async function fetchFaulknerNodes1() {
    try {
        const response = await axios.get(API_ROUTES.GRAPH + '/faulkner1');
        console.log('Fetched nodes:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching nodes:', error);
    }
}
