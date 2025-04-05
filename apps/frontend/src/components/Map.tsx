import { useEffect, useRef } from "react";
import leaflet from "leaflet";

export default function Map() {

    // type is null initially (unmounted) or a html element (mounted)
    const mapRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (mapRef.current) {  // 'null' is not assignable to parameter of type 'string | HTMLElement'
            const map = leaflet.map(mapRef.current).setView([42.2628, -71.8025], 13);

            leaflet.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19,
                attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            }).addTo(map);

            leaflet.marker([42.2628, -71.8025]).addTo(map)
                .bindPopup("Wow Worcester")
                .openPopup();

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
