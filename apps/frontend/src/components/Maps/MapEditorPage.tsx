import { useEffect, useState } from 'react';
import MapEditorContainer from '@/components/Maps/MapEditorContainer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { updateEdges, updateNodes } from '@/components/backend/mapeditor.ts';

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

interface MapEditorPageProps {
    fetchNodes: () => Promise<Node[]>;
    fetchEdges: () => Promise<Edge[]>;
    overlayImage: string;
    center: [number, number];
    bounds: [[number, number], [number, number]];
    floor: number;
    building: string;
}

export default function MapEditorPage({
    fetchNodes,
    fetchEdges,
    overlayImage,
    center,
    bounds,
    floor,
    building,
}: MapEditorPageProps) {
    const [nodes, setNodes] = useState<Node[] | null>(null);
    const [edges, setEdges] = useState<Edge[] | null>(null);
    const [newNodeID, setNewNodeID] = useState<string>('');
    const [newEdgeIDs, setNewEdgeIDs] = useState<string>('');
    const [deleteNodeID, setDeleteNodeID] = useState<string>('');

    useEffect(() => {
        fetchNodes().then(setNodes);
        fetchEdges().then(setEdges);
    }, [fetchNodes, fetchEdges]);

    const save = () => {
        console.log('Saved Nodes', nodes);
        console.log('Saved Edges', edges);
        updateNodes(nodes!).then(() => {
            updateEdges(edges!).then();
        });
    };

    const deleteNode = () => {
        const updatedNodes = nodes!.filter((node) => node.id !== deleteNodeID);
        const updatedEdges = edges!.filter(
            (edge) => edge.originID !== deleteNodeID && edge.destinationID !== deleteNodeID
        );

        setNodes(updatedNodes);
        setEdges(updatedEdges);
        setDeleteNodeID('');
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
                building: building,
                latitude: center[0],
                longitude: center[1],
                floor: floor,
                is_outside: false,
            };
            setNodes([...nodes!, newNode]);
        }

        const newEdgeIdsArray = newEdgeIDs
            .split(',')
            .map((s) => s.trim())
            .filter((s) => s !== '');

        const addedEdges = newEdgeIdsArray.map((id) => ({
            originID: newNodeID,
            originBuilding: building,
            destinationID: id,
            destinationBuilding: building,
        }));

        setEdges([...edges!, ...addedEdges]);
        setNewEdgeIDs('');
        setNewNodeID('');
    };

    const isReady = nodes !== null && edges !== null;

    return isReady ? (
        <>
            <Card className="absolute top-50 left-5 z-50 bg-white p-4 shadow-lg">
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
                </CardContent>
                <CardContent>
                    <Input
                        id="DeleteID"
                        placeholder="Enter Node ID to Delete"
                        value={deleteNodeID}
                        onChange={(e) => setDeleteNodeID(e.target.value)}
                    />
                    <Button onClick={deleteNode}>Delete Node</Button>
                </CardContent>
                <Button onClick={save}>Save</Button>
            </Card>
            <MapEditorContainer
                overlayImage={overlayImage}
                bounds={bounds}
                center={center}
                nodes={nodes!}
                edges={edges!}
            />
        </>
    ) : (
        <div>Loading...</div>
    );
}
