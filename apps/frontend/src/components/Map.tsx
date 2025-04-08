import { useState, useEffect, useRef } from "react";
// import "leaflet/dist/leaflet.css"
import leaflet from "leaflet";

import floor1 from "./../../public/Chestnut_Hill_Floor_1.png"
// import "leaflet-imageoverlay-rotated";
type MapProps = {
    path: [number, number][]
}
// import "leaflet/dist/leaflet.css";
// declare const L: any;

// Using Leaflet --> might have to re-write for google maps api
// export default function Map({path}: MapProps) {
export default function Map() {

    // type is null initially (unmounted) or a html element (mounted)
    const mapRef = useRef<HTMLDivElement | null>(null);

    // const path:[number, number][] =[[42.2628, -71.8025],[42.271107, -71.799573],[42.2741, -71.8085]];

    useEffect(() => {
        if (mapRef.current) {  // 'null' is not assignable to parameter of type 'string | HTMLElement'
            const map = leaflet.map(mapRef.current).setView([42.326195221363406, -71.15011538462956], 18);

            const imageUrl = floor1;
            const latLngBounds:[number, number][] = ([[42.326195221363406, -71.15011538462956], [ 42.32574733457765, -71.14923035707898],[ 42.32574733457765, -71.14923035707898]]);
            const overlay = leaflet.imageOverlay(imageUrl, latLngBounds, {
                opacity: 0.8,
                interactive: true
            }).addTo(map);

            // for Aditri purposes
            map.on('click', function (e) {
                const node: [number, number] = [e.latlng.lat, e.latlng.lng];
                console.log("Clicked location:", node);
            });

            // const topleft:[number, number] = ([42.32619318660335, -71.15012035754708]);
            // const topright:[number, number] = ([42.326235185229415, -71.1492800623619]);
            // const bottomleft:[number, number] = ([42.32569710813661, -71.15006224458082]);
            // const overlay = leaflet.imageOverlay.rotated(imageUrl, topleft, topright, bottomleft, {
            //     opacity: 0.8,
            //     errorOverlayUrl: errorOverlayUrl,
            //     alt: altText,
            //     interactive: true
            // }).addTo(map);

            //would need to replace with google maps api key? --> open street maps is open source
            leaflet.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            }).addTo(map);

            // leaflet.marker(path[0]).addTo(map)
            //     .bindPopup("Start")
            //     .openPopup();
            //
            // leaflet.marker(path[path.length -1] as [number, number]).addTo(map)
            //     .bindPopup("")
            //     .openPopup();
            //
            // leaflet.polyline(path, {color: "red"}).addTo(map);

            // leaflet.Routing.control({
            //     waypoints: [
            //         leaflet.latLng(57.74, 11.94),
            //         leaflet.latLng(57.6792, 11.949)
            //     ]
            // }).addTo(map);

            // Side effect:
            // clean if the component unmounts so map can be re-rendered again
            return () => {
                map.remove();
            };

        }
    });

    return (
        <div id="map" ref={mapRef}></div>
    );
}
