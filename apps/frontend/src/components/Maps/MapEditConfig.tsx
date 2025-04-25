import Chestnut from '../../../public/Chestnut.svg';
import Faulkner from '../../../public/faulknermapfromwong.svg';
import Patriot1 from '../../../public/patriotfloor1andparkinglot.svg';
import Patriot3 from '../../../public/patriotfloor3.svg';
import Patriot4 from '../../../public/patriotfloor1andparkinglot.svg';

import {
    fetchChestnutNodes1,
    fetchChestnutEdges,
    fetchFaulknerNodes1,
    fetchFaulknerEdges,
    fetchPatriotNodes1,
    fetchPatriotNodes3,
    fetchPatriotNodes4,
    fetchPatriotEdges,
} from '@/components/backend/graph';

interface Node {
    id: string;
    latitude: number;
    longitude: number;
    floor: number;
    building: string;
    is_outside: boolean;
    node_type?: string;
}

interface Edge {
    originID: string;
    originBuilding: string;
    destinationID: string;
    destinationBuilding: string;
}

interface MapConfigProps {
    fetchNodes: () => Promise<Node[]>;
    fetchEdges: () => Promise<Edge[]>;
    overlayImage: string;
    center: [number, number];
    bounds: [[number, number], [number, number]];
    building: string;
}

export default MapConfigProps;

export const mapConfigs: Record<string, Record<number, MapConfigProps>> = {
    chestnut: {
        1: {
            fetchNodes: fetchChestnutNodes1,
            fetchEdges: fetchChestnutEdges,
            overlayImage: Chestnut as string,
            center: [42.32578125688653, -71.14968776471345] as [number, number],
            bounds: [
                [42.32791996342603, -71.15113540939724],
                [42.32490187550619, -71.14515578962148],
            ] as [[number, number], [number, number]],
            building: 'chestnut',
        },
    },
    faulkner: {
        1: {
            fetchNodes: fetchFaulknerNodes1,
            fetchEdges: fetchFaulknerEdges,
            overlayImage: Faulkner as string,
            center: [42.301468, -71.128317] as [number, number],
            bounds: [
                [42.30299711631394, -71.13076884802399],
                [42.299807963761516, -71.12509254160525],
            ] as [[number, number], [number, number]],
            building: 'faulkner',
        },
    },
    patriot: {
        1: {
            fetchNodes: fetchPatriotNodes1,
            fetchEdges: fetchPatriotEdges,
            overlayImage: Patriot1 as string,
            center: [42.09247005726179, -71.26654094033039],
            bounds: [
                [42.09818602785422, -71.2737322848327],
                [42.08127965977266, -71.25198487858879],
            ],
            building: 'patriot',
        },
        3: {
            fetchNodes: fetchPatriotNodes3,
            fetchEdges: fetchPatriotEdges,
            overlayImage: Patriot3 as string,
            center: [42.09247005726179, -71.26654094033039],
            bounds: [
                [42.09818602785422, -71.2737322848327],
                [42.08127965977266, -71.25198487858879],
            ],
            building: 'patriot',
        },
        4: {
            fetchNodes: fetchPatriotNodes4,
            fetchEdges: fetchPatriotEdges,
            overlayImage: Patriot4 as string,
            center: [42.09247005726179, -71.26654094033039],
            bounds: [
                [42.09818602785422, -71.2737322848327],
                [42.08127965977266, -71.25198487858879],
            ],
            building: 'patriot',
        },
    },
};
