import MapContainer from '/src/components/Maps/MapContainer.tsx';
// import Chestnut from '../../../public/partriotplace-20-1-22-3.png';
import Faulkner from '../../../public/faulknermapfromwong.svg';
import { fetchChestnutPath } from '@/components/backend/pathfinding';

export default function FaulknerMap1({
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
            overlayImage={Faulkner as string}
            bounds={[
                [42.30299711631394, -71.13076884802399],
                [42.299807963761516, -71.12509254160525],
            ]}
            center={[42.301468, -71.128317]}
            fetchPath={fetchPath}
            pathParams={['20', parkingID.toString(), '3', departmentID.toString()]}
        />
    );
}
