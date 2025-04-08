'use client';
import React from 'react';
import { useState, useEffect } from 'react';

import {
    APIProvider,
    Map,
    AdvancedMarker,
    useMapsLibrary,
    useMap,
} from '@vis.gl/react-google-maps';
import {
    LoadScript,
    GoogleMap,
    DirectionsRenderer,
    DirectionsService,
} from '@react-google-maps/api';

export default function GoogleMapComponent(props) {
    console.log('props', props);
    const startPosition = { lat: 42.0925767, lng: -71.2660824 };
    const [map, setMap] = useState(false);
    return (
        <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
            <div style={{ width: '100%', height: '100%' }}>
                <GoogleMap
                    zoom={8} //15
                    center={props.startPosition}
                    mapContainerStyle={{ width: '600px', height: '400px' }}
                >
                    disableDefaultUI={false}
                    draggable={true}
                    <Directions origin={props.origin} destination={props.destination} />
                </GoogleMap>
            </div>
        </LoadScript>
    );
}

function Directions(props) {
    const map = useMap();
    const routesLibrary = useMapsLibrary('routes');
    const [directionsService, setDirectionsService] = useState<google.maps.DirectionsService>();
    const [directionsRenderer, setDirectionsRenderer] = useState<google.maps.DirectionsRenderer>(
        new google.maps.DirectionsRenderer()
    );
    const [routes, setRoutes] = useState<google.maps.DirectionsRoute[]>([]);

    useEffect(() => {
        if (!routesLibrary || !map) return;
        setDirectionsService(new routesLibrary.DirectionsService());
        directionsRenderer.setMap(map);
    }, [routesLibrary, map]);

    useEffect(() => {
        if (!directionsService || !directionsRenderer) return;

        directionsService
            .route({
                origin: props.origin,
                destination: props.destination,
                travelMode: google.maps.TravelMode.DRIVING,
                provideRouteAlternatives: true,
            })
            .then((response) => {
                directionsRenderer.setDirections(response);
                setRoutes(response.routes);
                // console.log(routes);
                //
                // const bounds = new google.maps.LatLngBounds();
                // const routePoints = routes[0].overview_path;
                //
                // for(let i = 0; i < routePoints.length; i++){
                //     const lat = routePoints[i].lat();
                //     const lng = routePoints[i].lng();
                //     const marker = new google.maps.marker.AdvancedMarkerElement({
                //         position: new google.maps.LatLng(lat, lng),
                //         map: map
                //     })
                //     bounds.extend(marker.position ?? new google.maps.LatLng(0, 0));
                // }
                // map.fitBounds(bounds);
            });
    }, [directionsService, directionsRenderer, props.destination, props.origin]);

    console.log(routes);

    return null;
}
