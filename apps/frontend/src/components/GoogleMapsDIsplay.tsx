import {
    GoogleMap,
    LoadScript,
    MarkerF,
    InfoWindow,
    DirectionsRenderer,
    DirectionsService,
} from '@react-google-maps/api';
import { getCoordinate, getPlaceID } from '@/components/backend/addressToCordinate.ts';
import { useEffect, useState } from 'react';

const address = '850 Boylston St, Chestnut Hill, MA 02467';
// const cords = await getCoordinate(address);
const cords = {
    lat: 42.326027684419316,
    lng: -71.14954331684208,
};
const placeid = await getPlaceID(address);
const origin = '100 Institute Rd, Worcester, MA 01609';
// const origincords = await getCoordinate(origin);
const origincords = {
    latitude: 42.326027684419316,
    longitude: -71.14954331684208,
};

export const MapDisplay = () => {
    const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number }>({
        lat: origincords.latitude,
        lng: origincords.longitude,
    });

    const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
    const [directionRenderer, setDirectionRenderer] =
        useState<google.maps.DirectionsRenderer | null>(null);

    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        const watch = navigator.geolocation.watchPosition(
            (position) => {
                const newlocation = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                };
                setCurrentLocation({
                    lat: newlocation.lat,
                    lng: newlocation.lng,
                });
                if (!window.google) return;
                console.log('hi again');
                const directionsService = new google.maps.DirectionsService();
                console.log('hi2');
                directionsService.route(
                    {
                        origin: newlocation,
                        destination: cords,
                        travelMode: google.maps.TravelMode.DRIVING,
                    },
                    (result, status) => {
                        setDirections(result);
                        console.log('results', result);
                    }
                );
                console.log(position.coords.latitude, position.coords.longitude);
            },
            (err) => {
                console.log(err);
            },
            {
                enableHighAccuracy: true,
                timeout: 30000,
                maximumAge: 0,
            }
        );

        return () => {
            navigator.geolocation.clearWatch(watch);
        };
    }, [loaded]);

    return (
        <LoadScript
            googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}
            onLoad={() => {
                setLoaded(true);
            }}
        >
            <GoogleMap
                mapContainerStyle={{ width: '600px', height: '400px' }}
                center={cords}
                zoom={12}
            >
                {/*<MarkerF position={cords}></MarkerF>*/}
                <MarkerF position={currentLocation} />
                {directions && <DirectionsRenderer directions={directions} />}

                <InfoWindow position={cords}>
                    <div>
                        <h2>Brigham & Women's Hospital</h2>
                        <p>850 Boylston St, Chestnut Hill, MA 02467</p>
                    </div>
                </InfoWindow>
            </GoogleMap>
        </LoadScript>
    );
};
