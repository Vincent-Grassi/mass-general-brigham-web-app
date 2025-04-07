"use client";
import React from "react";
import { useState } from 'react';

import {
    APIProvider,
    Map,
    AdvancedMarker,
    Pin,
    InfoWindow,
} from "@vis.gl/react-google-maps";

export default function GoogleMapComponent(props){
    const startPosition = { lat: 53.54, lng: 10 }
    const [map, setMap] = useState(false);

    return (
        <APIProvider apiKey={process.env.REACT_APP_GOOGLE_API_KEY}>
            <div style={{width: "100%", height: "100vh" }}>
                <Map zoom={9} center={startPosition} mapId={process.env.DEFAULT_GOOGLE_MAP_ID}>
                    <AdvancedMarker center={startPosition} />
                </Map>
            </div>
        </APIProvider>
    )

}
