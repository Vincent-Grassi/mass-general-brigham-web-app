import { useEffect } from 'react';
import MapContainer from '/src/components/Maps/MapContainer.tsx';
import Chestnut from '../../../public/Chestnut.svg';
import { fetchChestnutNodes1, fetchChestnutEdges } from '@/components/backend/graph';
import { fetchChestnutPath } from '@/components/backend/pathfinding';
import { useMapData } from './MapDataContext';

export default function ChestnutMap1({
    parkingID,
    departmentID,
    type,
}: {
    parkingID: number;
    departmentID: number;
    type: string;
}) {
    // const { nodes, edges, setNodes, setEdges } = useMapData();
    // if nodes or edges doesn't exist, use api call to get
    // useEffect(() => {
    //     if (nodes.length === 0 || edges.length === 0) {
    //         fetchChestnutNodes1().then(setNodes);
    //         fetchChestnutEdges().then(setEdges);
    //     }
    // }, []);
    return (
        <MapContainer
            mapType={type as 'path' | 'graph'}
            overlayImage={Chestnut as string}
            bounds={[
                [42.32791996342603, -71.15113540939724],
                [42.32490187550619, -71.14515578962148],
            ]}
            center={[42.32578125688653, -71.14968776471345]}
            fetchNodes={fetchChestnutNodes1}
            fetchEdges={fetchChestnutEdges}
            fetchPath={fetchChestnutPath}
            pathParams={['20', parkingID.toString(), '3', departmentID.toString()]}
        />
    );
}
