import MapContainer from '@/components/Maps/MapContainer';
import Faulkner from '../../../public/faulknermapfromwong.svg';

export default function FaulknerMap1({
    parkingID,
    departmentID,
    floor,
    building,
}: {
    parkingID: string;
    departmentID: string;
    floor: number;
    building: string;
}) {
    return (
        <MapContainer
            overlayImage={Faulkner as string}
            bounds={[
                [42.30299711631394, -71.13076884802399],
                [42.299807963761516, -71.12509254160525],
            ]}
            center={[42.301468, -71.128317]}
            pathParams={['24', parkingID.toString(), departmentID.toString()]}
            floor={floor}
            building={building}
        />
    );
}
