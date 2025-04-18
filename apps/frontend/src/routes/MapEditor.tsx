import ChestnutMap1 from '@/components/Maps/ChestnutMap1.tsx';
import { useMapData } from './../components/Maps/MapDataContext';
import { Button } from '@/components/ui/button';
const MapEditor = () => {
    const { nodes, edges, setNodes, setEdges } = useMapData();
    const addNode = () => {
        const newNode = {
            id: (Number(nodes[nodes.length - 1].id) + 1).toString(),
            latitude: 42.326,
            longitude: -71.149,
            floor: 1,
            building: 'Chestnut',
            is_outside: false,
        };
        setNodes((prev) => [...prev, newNode]);
    };
    // const addEdges = () => {
    //
    // };
    const deleteNode = (id: string) => {
        setNodes((prev) => prev.filter((node) => node.id !== id));
        setEdges((prev) =>
            prev.filter((edge) => edge.originID !== id && edge.destinationID !== id)
        );
    };
    return (
        <div style={{ width: '800px', height: '600px' }}>
            <Button onClick={addNode}>Add Node</Button>
            <ChestnutMap1 parkingID={3} departmentID={22} type={'graph'} />
        </div>
    );
};

export default MapEditor;
