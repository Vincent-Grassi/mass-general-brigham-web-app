import Chestnut from '../../../public/Chestnut.svg';
import { fetchChestnutNodes1, fetchChestnutEdges } from '@/components/backend/graph';
import MapEditorPage from './MapEditorPage';

export default function ChestnutMap1Edit() {
    return (
        <MapEditorPage
            fetchNodes={fetchChestnutNodes1}
            fetchEdges={fetchChestnutEdges}
            overlayImage={Chestnut as string}
            center={[42.32578125688653, -71.14968776471345]}
            bounds={[
                [42.32791996342603, -71.15113540939724],
                [42.32490187550619, -71.14515578962148],
            ]}
            floor={1}
            building="chestnut"
        />
    );
}
