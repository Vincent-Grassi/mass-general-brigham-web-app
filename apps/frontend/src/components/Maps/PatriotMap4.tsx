import MapContainer from './MapContainer';
import Patriot4 from '../../../public/partriotplace-20-1-22-3.png';
import { fetchPatriotPath } from '@/components/backend/pathfinding.ts';
import { fetchPatriotEdges, fetchPatriotNodes4 } from '@/components/backend/graph.ts';

export default function PatriotMap4({
    parkingID,
    departmentID,
    type,
}: {
    parkingID: number;
    departmentID: number;
    type: string;
}) {
    return (
        <MapContainer
            mapType={type as 'path' | 'graph'}
            overlayImage={Patriot4 as string}
            bounds={[
                [42.09396963349228, -71.26767853445804],
                [42.09151655785644, -71.26522545882219],
            ]}
            center={[42.09272, -71.26613]}
            fetchNodes={fetchPatriotNodes4}
            fetchEdges={fetchPatriotEdges}
            fetchPath={fetchPatriotPath}
            pathParams={[parkingID.toString(), departmentID.toString()]}
        />
    );
}
