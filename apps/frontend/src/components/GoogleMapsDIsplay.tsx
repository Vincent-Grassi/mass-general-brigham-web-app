import { DirectionsRenderer, GoogleMap, LoadScript, MarkerF } from '@react-google-maps/api';
import { getCoordinate, getPlaceID } from '@/components/backend/addressToCordinate.ts';
import { useEffect, useState } from 'react';
import TravelMode = google.maps.TravelMode;

const address = '850 Boylston St, Chestnut Hill, MA 02467';
// const cords = await getCoordinate(address);
const cords2 = {
    lat: 42.2742930539835,
    lng: -71.80799855932509,
};
// const placeid = await getPlaceID(address);
const origin = '100 Institute Rd, Worcester, MA 01609';
// const origincords = await getCoordinate(origin);
const origincords = {
    latitude: 42.326027684419316,
    longitude: -71.14954331684208,
};

export const MapDisplay = ({ origin, address, useUser }) => {
    console.log('passed in origin', origin);
    const [currentLocation, setCurrentLocation] = useState<{ lat: number; lng: number }>({
        lat: origincords.latitude,
        lng: origincords.longitude,
    });
    const [destination, setDestination] = useState<{ lat: number; lng: number }>({
        lat: 0,
        lng: 0,
    });
    const [start, setStart] = useState<{ lat: number; lng: number }>({
        lat: 0,
        lng: 0,
    });

    useEffect(() => {
        if (typeof address === 'undefined') return;
        getCoordinate(address).then((result) => {
            console.log('Addres result', result);
            setDestination({ lat: result.lat, lng: result.lng });
            console.log('changed destination', destination);
        });
    }, [address]);


    const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
    const [directionRenderer, setDirectionRenderer] =
        useState<google.maps.DirectionsRenderer | null>(null);

    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        // const watch = navigator.geolocation.watchPosition(
        //     (position) => {
        //         const newlocation = {
        //             lat: position.coords.latitude,
        //             lng: position.coords.longitude,
        //         };
        //         setCurrentLocation({
        //             lat: newlocation.lat,
        //             lng: newlocation.lng,
        //         });
        //         console.log('useUser', useUser);
        //         console.log('hi again');
        //         const directionsService = new google.maps.DirectionsService();
        //         console.log('hi2');
        //         directionsService.route(
        //             {
        //                 origin: newlocation,
        //                 destination: destination,
        //                 travelMode: google.maps.TravelMode.DRIVING,
        //             },
        //             (result, status) => {
        //                 setDirections(result);
        //                 console.log('results', result);
        //             }
        //         );
        //         console.log(position.coords.latitude, position.coords.longitude);
        //     },
        //     (err) => {
        //         console.log(err);
        //     },
        //     {
        //         enableHighAccuracy: true,
        //         timeout: 30000,
        //         maximumAge: 0,
        //     }
        // );
        //
        // return () => {
        //     if (useUser > 0) {
        //         navigator.geolocation.clearWatch(watch);
        //     }
        // };
        const directionsService = new google.maps.DirectionsService();
        directionsService.route(
            {
                origin: origin,
                destination: destination,
                travelMode: google.maps.TravelMode.DRIVING,
            },
            (result, status) => {
                setDirections(result);
                console.log('results', result);
            }
        );
    }, [loaded, useUser, destination, origin]);

    if (!address) {
        return (
            // <LoadScript
            //     googleMapsApiKey={import.meta.env.VITE_GOOGLE_API_KEY}
            //     onLoad={() => {
            //         setLoaded(true);
            //     }}
            // >
                <GoogleMap
                    mapContainerStyle={{ width: '100%', height: '100%' }}
                    center={cords2}
                    zoom={12}
                >
                    {/*<MarkerF position={cords}></MarkerF>*/}
                    {/*<MarkerF position={currentLocation} />*/}
                    {directions && <DirectionsRenderer directions={directions} />}
                </GoogleMap>
            // </LoadScript>
        );
    }

    console.log("Using end point of " + address);
    console.log(destination);
    console.log("Using starting point of " + origin);
    return (
        // <LoadScript
        //     googleMapsApiKey={import.meta.env.VITE_GOOGLE_API_KEY}
        //     onLoad={() => {
        //         setLoaded(true);
        //     }}
        // >
            <GoogleMap
                mapContainerStyle={{ width: '100%', height: '100%' }}
                center={destination}
                zoom={12}
            >
                {/*<MarkerF position={cords}></MarkerF>*/}
                <MarkerF position={origin} />
                <MarkerF position={destination} />
                {directions && <DirectionsRenderer directions={directions} />}

                {/*<InfoWindow position={destination}>*/}
                {/*    <div>*/}
                {/*        <h2>Brigham & Women's Hospital</h2>*/}
                {/*        <p>850 Boylston St, Chestnut Hill, MA 02467</p>*/}
                {/*    </div>*/}
                {/*</InfoWindow>*/}
            </GoogleMap>
        // </LoadScript>
    );
};
