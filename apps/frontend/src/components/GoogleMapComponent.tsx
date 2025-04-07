"use client";
import React from "react";
import { useState, useEffect } from 'react';

import {
    APIProvider,
    Map,
    AdvancedMarker,
    useMapsLibrary,
    useMap

} from "@vis.gl/react-google-maps";

export default function GoogleMapComponent(props){
    const startPosition = { lat: 42.0925767, lng:-71.2660824 }
    const [map, setMap] = useState(false);
    return (
        <APIProvider apiKey="AIzaSyBeEAxvgE2_jxDfU3oZG4ZaaIUfdj0G5Rk">
            <div style={{width: "100%", height: "100vh" }}>
                <Map zoom={9} center={startPosition} mapId="bf577ddd6e9a68b0" fullscreenControl={false}>
                    <Directions origin={props.origin} destination={props.destination}/>
                </Map>
            </div>
        </APIProvider>
    )

}

function Directions(props){
    const map = useMap();
    const routesLibrary = useMapsLibrary("routes");
    const [directionsService, setDirectionsService] = useState<google.maps.DirectionsService>();
    const [directionsRenderer, setDirectionsRenderer] = useState<google.maps.DirectionsRenderer>(new google.maps.DirectionsRenderer());
    const [routes, setRoutes] = useState<google.maps.DirectionsRoute[]>([]);

    useEffect(() => {
        if(!routesLibrary || !map) return;
        setDirectionsService(new routesLibrary.DirectionsService());
        directionsRenderer.setMap(map);
    }, [routesLibrary, map])

    useEffect(() => {
        if (!directionsService || !directionsRenderer) return;

        directionsService.route({
            origin: props.origin,
            destination: props.destination,
            travelMode: google.maps.TravelMode.DRIVING,
            provideRouteAlternatives: true,
        }).then((response) => {
            directionsRenderer.setDirections(response);
            setRoutes(response.routes);
        });
    }, [directionsService, directionsRenderer, props.destination, props.origin]);

    console.log(routes);

    return null;
}

