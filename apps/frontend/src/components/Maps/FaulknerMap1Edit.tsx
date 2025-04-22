import Faulkner from '../../../public/faulknermapfromwong.svg';
import { fetchChestnutNodes1, fetchChestnutEdges } from '@/components/backend/graph';
import { fetchFaulknerNodes1, fetchFaulknerEdges } from '@/components/backend/graph';
import MapEditorPage from './MapEditorPage';

export default function FaulknerMap1Edit() {
    return (
        <MapEditorPage
            fetchNodes={fetchFaulknerNodes1}
            fetchEdges={fetchFaulknerEdges}
            overlayImage={Faulkner as string}
            center={[42.301468, -71.128317]}
            bounds={[
                [42.30299711631394, -71.13076884802399],
                [42.299807963761516, -71.12509254160525],
            ]}
            floor={1}
            building="faulkner"
        />
    );
}
