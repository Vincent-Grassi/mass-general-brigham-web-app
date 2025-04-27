import MapContainer from '@/components/Maps/MapContainer';
import Chestnut from '../../../public/Chestnut.svg';

export default function ChestnutMap1({
    stopParams,
    floor,
    building,
}: {
    stopParams: string[];
    floor: number;
    building: string;
}) {
    return (
        <MapContainer
            overlayImage={Chestnut as string}
            bounds={[
                [42.32791996342603, -71.15113540939724],
                [42.32490187550619, -71.14515578962148],
            ]}
            center={[42.32578125688653, -71.14968776471345]}
            pathParams={stopParams}
            floor={floor}
            building={building}
        />
    );
}
