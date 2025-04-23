import { DirectionsRenderer, GoogleMap, MarkerF } from '@react-google-maps/api';
import { getCoordinate } from '@/components/backend/addressToCordinate.ts';
import { useEffect, useState } from 'react';

const cords2 = {
    lat: 42.2742930539835,
    lng: -71.80799855932509,
};

const origin = '100 Institute Rd, Worcester, MA 01609';

const origincords = {
    latitude: 42.326027684419316,
    longitude: -71.14954331684208,
};

export const MapDisplay = ({ origin, address, useUser, mode, setSteps, panel }) => {
    console.log('passed in origin', origin);
    const [destination, setDestination] = useState<{ lat: number; lng: number }>({
        lat: 0,
        lng: 0,
    });

    useEffect((): void => {
        if (typeof address === 'undefined') return;
        getCoordinate(address).then((result): void => {
            console.log('Addres result', result);
            setDestination({ lat: result.lat, lng: result.lng });
            console.log('changed destination', destination);
        });
    }, [address]);

    const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);

    const [loaded, setLoaded] = useState(false);

    useEffect((): void => {
        const directionsService = new google.maps.DirectionsService();
        directionsService.route(
            {
                origin: origin,
                destination: destination,
                travelMode: mode,
            },
            (result, status): void => {
                setDirections(result);
                setSteps(result.routes[0].legs[0].steps);
                console.log('results', result);
                console.log('direction legs', result.routes[0].legs[0].steps);
            }
        );
    }, [loaded, useUser, destination, origin, mode]);

    if (!address) {
        return (
            <GoogleMap
                mapContainerStyle={{ width: '100%', height: '100%' }}
                center={cords2}
                zoom={12}
            >
                {/*<MarkerF position={cords}></MarkerF>*/}
                {/*<MarkerF position={currentLocation} />*/}
                {directions && <DirectionsRenderer panel={panel} directions={directions} />}
            </GoogleMap>
        );
    }

    console.log('Using end point of ' + address);
    console.log(destination);
    console.log('Using starting point of ' + origin);
    return (
        <GoogleMap
            mapContainerStyle={{ width: '100%', height: '100%' }}
            center={destination}
            zoom={12}
        >
            {/*<MarkerF position={cords}></MarkerF>*/}
            <MarkerF position={origin} />
            <MarkerF position={destination} />
            {directions && (
                <DirectionsRenderer
                    panel={document.getElementById('directionsPanel')}
                    directions={directions}
                />
            )}
        </GoogleMap>
    );
};
