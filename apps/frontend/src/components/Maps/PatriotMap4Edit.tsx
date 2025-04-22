// import Patriot1 from './../../../public/partriotplace-20-1-22-3.png';
import Patriot4 from '../../../public/patriotfloor1andparkinglot.svg';
import { fetchPatriotNodes4, fetchPatriotEdges } from '@/components/backend/graph';
import MapEditorPage from './MapEditorPage';

export default function PatriotMap3Edit() {
    return (
        <MapEditorPage
            fetchNodes={fetchPatriotNodes4}
            fetchEdges={fetchPatriotEdges}
            overlayImage={Patriot4 as string}
            center={[42.09247005726179, -71.26654094033039]}
            bounds={[
                [42.09818602785422, -71.2737322848327],
                [42.08127965977266, -71.25198487858879],
            ]}
            floor={4}
            building="Patriot"
        />
    );
}
