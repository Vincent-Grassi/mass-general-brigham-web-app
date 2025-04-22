import Patriot1 from './../../../public/partriotplace-20-1-22-3.png';
import { fetchPatriotNodes4, fetchPatriotEdges } from '@/components/backend/graph';
import MapEditorPage from './MapEditorPage';

export default function PatriotMap3Edit() {
    return (
        <MapEditorPage
            fetchNodes={fetchPatriotNodes4}
            fetchEdges={fetchPatriotEdges}
            overlayImage={Patriot1 as string}
            center={[42.09272, -71.26613]}
            bounds={[
                [42.09396963349228, -71.26767853445804],
                [42.09151655785644, -71.26522545882219],
            ]}
            floor={4}
            building="Patriot"
        />
    );
}
