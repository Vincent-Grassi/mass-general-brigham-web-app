import { useEffect, useState } from 'react';
import MapContainer from '/src/components/Maps/MapContainer.tsx';
import Chestnut from '../../../public/Chestnut.svg';
import { fetchChestnutNodes1, fetchChestnutEdges } from '@/components/backend/graph';
import { fetchChestnutPath } from '@/components/backend/pathfinding';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';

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
    const [newNodeID, setNewNodeID] = useState<string>('');
    const [newEdgeIDs, setNewEdgeIDs] = useState<string>('');

    useEffect(() => {
        fetchChestnutNodes1().then(setNodes);
        fetchChestnutEdges().then(setEdges);
    }, []);

    // for checking what should be sent to the database
    useEffect(() => {
        console.log('UpdatedNodes', nodes);
        console.log('UpdatedEdges', edges);
    }, [nodes, edges]);

    const addNode = () => {
        const newNode = {
            id: newNodeID,
            latitude: 42.326,
            longitude: -71.149,
            floor: 1,
            building: 'Chestnut',
            is_outside: false,
        };
        const newNodes = [...nodes, newNode];
        setNodes(newNodes);

        const newEdgeIdsArray = newEdgeIDs
            .split(',')
            .map((s) => s.trim())
            .filter((s) => s !== '');

        console.log('ids', newEdgeIdsArray);
        const addedEdges = [];
        newEdgeIdsArray.forEach((id) => {
            console.log('id', id);
            const newEdge = {
                originID: newNodeID,
                destinationID: id,
            };
            addedEdges.push(newEdge);
        });
        const newEdges = [...edges, addedEdges];
        setEdges([...edges, ...addedEdges]);

        // console.log('UpdatedNodes', nodes);
        // console.log('UpdatedEdges', edges);
    };

    const isReady = nodes !== null && edges !== null;
    return isReady ? (
        <>
            <Card>
                <CardContent>
                    <Input
                        id="NodeID"
                        placeholder="Enter Node ID"
                        onChange={(e) => setNewNodeID(e.target.value)}
                    />
                    <Input
                        id="EdgeIDs"
                        placeholder="Enter Edge IDs"
                        onChange={(e) => setNewEdgeIDs(e.target.value)}
                    />
                    <Button onClick={addNode}>Add Node</Button>
                </CardContent>
            </Card>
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
