import { useEffect, useState } from 'react';
import MapEditorContainer from '@/components/Maps/MapEditorContainer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { updateEdges, updateNodes } from '@/components/backend/mapeditor.ts';
import { getEdges, getNodes, getNodesByFloor } from '@/components/backend/graph.ts';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

interface Node {
    id: string;
    latitude: number;
    longitude: number;
    floor: number;
    building: string;
    outside: boolean;
    type?: string;
    aliases?: string[];
}

interface Edge {
    originID: string;
    originBuilding: string;
    destinationID: string;
    destinationBuilding: string;
}

interface MapEditorPageProps {
    overlayImage: string;
    center: [number, number];
    bounds: [[number, number], [number, number]];
    floor: number;
    building: string;
}

export default function MapEditorPage({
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
    const [type, setType] = useState<string>('');
    const [outside, setOutside] = useState<boolean>(false);
    const [deleteNodeID, setDeleteNodeID] = useState<string>('');

    useEffect(() => {
        console.log('Buiding:', building, 'Floor:', floor);
        getNodesByFloor(building, floor).then(setNodes);
        console.log('SETNODES', nodes);
        getEdges(building).then(setEdges);
        console.log('SETEDGES', edges);
    }, [building, floor]);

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

        // const nodeExists = nodes!.some((node) => node.id === newNodeID);
        const nodeExists = nodes!.find((node) => node.id === newNodeID);
        if (!nodeExists) {
            const newNode = {
                id: newNodeID,
                building: building,
                latitude: center[0],
                longitude: center[1],
                floor: floor,
                outside: outside,
                type: type.trim() === '' ? 'untyped' : type, // if no type given, untyped
            };
            setNodes([...nodes!, newNode]);
        } else {
            nodeExists.outside = outside;
            nodeExists.type = type.trim() === '' ? 'untyped' : type;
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
        setType('');
        setOutside(false);
    };

    const isReady = nodes !== null && edges !== null;

    return isReady ? (
        <>
            <Card className="absolute top-10 left-5 z-50 p-1 shadow-lg w-[350px]">
                <CardContent>
                    <Label className="block w-full text-center p-4">Node Editor</Label>
                    <hr />
                    <Label className="p-2 pb-2">Enter Node ID (New or Existing)</Label>
                    <Input
                        id="NodeID"
                        placeholder="New or Existing Node ID"
                        value={newNodeID}
                        onChange={(e) => setNewNodeID(e.target.value)}
                    />
                    <Label className="p-2 pb-2">Enter IDs of Connected Nodes</Label>
                    <Input
                        id="EdgeIDs"
                        placeholder="IDs of Connected Nodes"
                        value={newEdgeIDs}
                        onChange={(e) => setNewEdgeIDs(e.target.value)}
                    />
                    <div className="flex flex-row p-2 pb-2">
                        <Label>Outside</Label>
                        <Switch
                            id="Outside"
                            checked={outside}
                            onCheckedChange={(checked) => setOutside(checked)}
                            className="ml-1"
                        />
                    </div>
                    <div className="flex flex-col gap-2">
                        <Label htmlFor="Type" className="p-2 pb-2">
                            Enter the type of this node
                        </Label>
                        <Input
                            id="Type"
                            placeholder="Type of Node"
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                        />
                        <div className="flex justify-end">
                            <Button onClick={addNode}>Add/Update Node</Button>
                        </div>
                    </div>
                </CardContent>
                {/*<hr />*/}
                <CardContent>
                    <div className="flex flex-col gap-2">
                        <Label className="p-2 pb-2">Enter Node ID to Delete</Label>
                        <Input
                            id="DeleteID"
                            placeholder="ID to Delete"
                            value={deleteNodeID}
                            onChange={(e) => setDeleteNodeID(e.target.value)}
                        />
                        <div className="flex justify-end">
                            <Button onClick={deleteNode}>Delete Node</Button>
                        </div>
                    </div>
                </CardContent>
                {/*<hr />*/}
                <Button className="m-3" onClick={save}>
                    Save
                </Button>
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
