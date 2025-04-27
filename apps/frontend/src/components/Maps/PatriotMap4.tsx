import MapContainer from './MapContainer';
import Patriot4 from '../../../public/patriotfloor1andparkinglot.svg';

export default function PatriotMap4({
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
            overlayImage={Patriot4 as string}
            bounds={[
                [42.09818602785422, -71.2737322848327],
                [42.08127965977266, -71.25198487858879],
            ]}
            center={[42.09247005726179, -71.26654094033039]}
            pathParams={stopParams}
            floor={floor}
            building={building}
        />
    );
}
