import MapContainer from '/src/components/Maps/MapContainer.tsx';
import Chestnut from '../../../public/Chestnut.svg';
import { fetchChestnutPath } from '@/components/backend/pathfinding';
import { usePathContext } from '@/components/contexts/context.ts';

export default function ChestnutMap1({
    parkingID,
    departmentID,
    algorithm,
}: {
    parkingID: number;
    departmentID: number;
    algorithm: string;
}) {
    let fetchPath;
    if (algorithm === 'dijkstra') {
        fetchPath = fetchChestnutPath;
    }
    return (
        <MapContainer
            overlayImage={Chestnut as string}
            bounds={[
                [42.32791996342603, -71.15113540939724],
                [42.32490187550619, -71.14515578962148],
            ]}
            center={[42.32578125688653, -71.14968776471345]}
            fetchPath={fetchPath}
            pathParams={['20', parkingID.toString(), '3', departmentID.toString()]}
        />
    );
}
