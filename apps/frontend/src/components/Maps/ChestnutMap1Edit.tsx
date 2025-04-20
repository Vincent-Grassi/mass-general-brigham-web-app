import { useEffect, useState } from 'react';
import MapEditorContainer from '/src/components/Maps/MapEditorContainer.tsx';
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
export default function ChestnutMap1Edit({}: {
    parkingID: number;
    departmentID: number;
    type: string;
}) {
    const [nodes, setNodes] = useState<Node[] | null>(null);
    const [edges, setEdges] = useState<Edge[] | null>(null);
    const [newNodeID, setNewNodeID] = useState<string>('');
    const [newEdgeIDs, setNewEdgeIDs] = useState<string>('');
    const [deleteNodeID, setdeleteNodeID] = useState<string>('');

    useEffect(() => {
        fetchChestnutNodes1().then(setNodes);
        fetchChestnutEdges().then(setEdges);
    }, []);

    const save = () => {
        console.log('Saved Nodes', nodes);
        console.log('Saved Edges', edges);
    };
    const deleteNode = () => {
        const updatedNodes = nodes!.filter((node) => node.id !== deleteNodeID);
        const updatedEdges = edges!.filter(
            (edge) => edge.originID !== deleteNodeID && edge.destinationID !== deleteNodeID
        );

        setNodes(updatedNodes);
        setEdges(updatedEdges);
        setdeleteNodeID('');
    };
    const addNode = () => {
        if (newNodeID.trim() === '') {
            alert('Node ID is empty.');
            return;
        }
        const newNode = {
            id: newNodeID,
            latitude: 42.32578125688653,
            longitude: -71.14968776471345,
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
        setEdges([...edges, ...addedEdges]);
        setNewEdgeIDs('');
        setNewNodeID('');
    };

    const isReady = nodes !== null && edges !== null;
    return isReady ? (
        <>
            <Card>
                <CardContent>
                    <Input
                        id="NodeID"
                        placeholder="Enter Node ID"
                        value={newNodeID}
                        onChange={(e) => setNewNodeID(e.target.value)}
                    />
                    <Input
                        id="EdgeIDs"
                        placeholder="Enter Edge IDs"
                        value={newEdgeIDs}
                        onChange={(e) => setNewEdgeIDs(e.target.value)}
                    />
                    <Button onClick={addNode}>Add Node</Button>
                    <Button onClick={save}>Save</Button>
                </CardContent>
                <CardContent>
                    <Input
                        id="DeleteID"
                        placeholder="Enter Node ID to Delete"
                        value={deleteNodeID}
                        onChange={(e) => setdeleteNodeID(e.target.value)}
                    />
                    <Button onClick={deleteNode}>Delete Node</Button>
                </CardContent>
            </Card>
            <MapEditorContainer
                overlayImage={Chestnut as string}
                bounds={[
                    [42.32791996342603, -71.15113540939724],
                    [42.32490187550619, -71.14515578962148],
                ]}
                center={[42.32578125688653, -71.14968776471345]}
                nodes={nodes!}
                edges={edges!}
            />
        </>
    ) : (
        <div>Loading...</div>
    );
}
