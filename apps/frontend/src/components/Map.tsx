import { useState, useEffect, useRef } from "react";
import leaflet from "leaflet";

export default function Map() {

    // type is null initially (unmounted) or a html element (mounted)
    const mapRef = useRef<HTMLDivElement | null>(null);
    // const [path, setPath] = useState()

    useEffect(() => {
        if (mapRef.current) {  // 'null' is not assignable to parameter of type 'string | HTMLElement'
            const map = leaflet.map(mapRef.current).setView([42.2628, -71.8025], 16);

            leaflet.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            }).addTo(map);

            const path:[number, number][] =[[42.2628, -71.8025],[42.271107, -71.799573],[42.2741, -71.8085]];

            leaflet.marker(path[0]).addTo(map)
                .bindPopup("Wow Worcester")
                .openPopup();

            leaflet.marker(path[path.length -1] as [number, number]).addTo(map)
                .bindPopup("Wow WPI")
                .openPopup();

            leaflet.polyline(path, {color: "red"}).addTo(map);
            // Side effect:
            // clean if the component unmounts so map can be re-rendered again
            return () => {
                map.remove();
            };
        }
    }, []);

    return (
        <div id="map" ref={mapRef}></div>
    );
}
