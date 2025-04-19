import { useEffect, useState } from 'react';
import MapContainer from '/src/components/Maps/MapContainer.tsx';
import Chestnut from '../../../public/Chestnut.svg';
import { fetchChestnutNodes1, fetchChestnutEdges } from '@/components/backend/graph';
import { fetchChestnutPath } from '@/components/backend/pathfinding';
import { Button } from '@/components/ui/button';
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
    destinationID: string;
}
export default function ChestnutMap1({
    parkingID,
    departmentID,
    type,
}: {
    parkingID: number;
    departmentID: number;
    type: string;
}) {
    const [nodes, setNodes] = useState<Node[] | null>(null);
    const [edges, setEdges] = useState<Edge[] | null>(null);

    useEffect(() => {
        fetchChestnutNodes1().then(setNodes);
        fetchChestnutEdges().then(setEdges);
    }, []);

    const addNode = () => {
        const newNode = {
            id: '100',
            latitude: 42.326,
            longitude: -71.149,
            floor: 1,
            building: 'Chestnut',
            is_outside: false,
        };
        const newEdge = {
            originID: '100',
            destinationID: '5',
        };
        const newNodes = [...nodes, newNode];
        const newEdges = [...edges, newEdge];
        setNodes(newNodes);
        setEdges(newEdges);
    };

    const isReady = nodes !== null && edges !== null;
    return isReady ? (
        <>
            <Button onClick={addNode}>Add Node</Button>
            <MapContainer
                mapType={type as 'path' | 'graph'}
                overlayImage={Chestnut as string}
                bounds={[
                    [42.32791996342603, -71.15113540939724],
                    [42.32490187550619, -71.14515578962148],
                ]}
                center={[42.32578125688653, -71.14968776471345]}
                nodes={nodes!}
                edges={edges!}
                fetchPath={fetchChestnutPath}
                pathParams={['20', parkingID.toString(), '3', departmentID.toString()]}
            />
        </>
    ) : (
        <div>Loading...</div>
    );
}
