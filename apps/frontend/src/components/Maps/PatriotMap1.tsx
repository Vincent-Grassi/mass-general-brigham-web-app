import MapContainer from './MapContainer';
// import Patriot1 from '../../../public/partriotplace-20-1-22-3.png';
import Patriot1 from '../../../public/patriotfloor1andparkinglot.svg';
import { fetchPatriotPath } from '@/components/backend/pathfinding';

export default function PatriotMap1({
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
        fetchPath = fetchPatriotPath;
    }
    return (
        <MapContainer
            overlayImage={Patriot1 as string}
            bounds={[
                [42.09818602785422, -71.2737322848327],
                [42.08127965977266, -71.25198487858879],
            ]}
            center={[42.09247005726179, -71.26654094033039]}
            fetchPath={fetchPath}
            // 41
            pathParams={[parkingID.toString(), '41', departmentID.toString()]}
        />
    );
}
