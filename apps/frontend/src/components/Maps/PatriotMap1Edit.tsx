import { useEffect, useState } from 'react';
import MapEditorContainer from '/src/components/Maps/MapEditorContainer.tsx';
import Patriot1 from './../../../public/partriotplace-20-1-22-3.png';
import { fetchPatriotEdges, fetchPatriotNodes1 } from '@/components/backend/graph.ts';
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
        fetchPatriotNodes1().then(setNodes);
        fetchPatriotEdges().then(setEdges);
    }, []);

    const save = () => {
        console.log('Saved Nodes', nodes);
        console.log('Saved Edges', edges);
    };
    const deleteNode = () => {
        const updatedNodes = nodes.filter((node) => node.id !== deleteNodeID);
        const updatedEdges = edges.filter(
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
        const nodeExists = nodes!.some((node) => node.id === newNodeID);
        if (!nodeExists) {
            const newNode = {
                id: newNodeID,
                latitude: 42.09272,
                longitude: -71.26613,
                floor: 1,
                building: 'Chestnut',
                is_outside: false,
            };
            const newNodes = [...nodes, newNode];
            setNodes(newNodes);
        }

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
                overlayImage={Patriot1 as string}
                bounds={[
                    [42.09396963349228, -71.26767853445804],
                    [42.09151655785644, -71.26522545882219],
                ]}
                center={[42.09272, -71.26613]}
                nodes={nodes!}
                edges={edges!}
            />
        </>
    ) : (
        <div>Loading...</div>
    );
}
