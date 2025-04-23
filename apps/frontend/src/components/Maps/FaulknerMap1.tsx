import MapContainer from '/src/components/Maps/MapContainer.tsx';
// import Chestnut from '../../../public/partriotplace-20-1-22-3.png';
import Faulkner from '../../../public/faulknermapfromwong.svg';
import { fetchFaulknerPath } from '@/components/backend/pathfinding';
import { useEffect, useRef } from 'react';
import leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { fetchFaulknerEdges, fetchFaulknerNodes1 } from '@/components/backend/graph.ts';
export default function FaulknerMap1({
    parkingID,
    departmentID,
    algorithm,
}: {
    parkingID: number;
    departmentID: number;
    algorithm: string;
}) {
    // let fetchPath;
    // if (algorithm === 'dijkstra') {
    const fetchPath = fetchFaulknerPath;
    // }
    return (
        <MapContainer
            overlayImage={Faulkner as string}
            bounds={[
                [42.30299711631394, -71.13076884802399],
                [42.299807963761516, -71.12509254160525],
            ]}
            center={[42.301468, -71.128317]}
            fetchPath={fetchPath}
            pathParams={['24', parkingID.toString(), departmentID.toString()]}
        />
    );
}
