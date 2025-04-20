import { useEffect, useRef } from 'react';
import leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface Node {
    id: string;
    latitude: number;
    longitude: number;
    floor: number;
    building: string;
    is_outside: boolean;
    node_type?: string;
}

interface Edge {
    originID: string;
    destinationID: string;
}

interface MapContainerProps {
    overlayImage: string;
    bounds: [[number, number], [number, number]];
    center: [number, number];
    fetchNodes: () => Promise<Node[]>;
    fetchEdges?: () => Promise<Edge[]>;
    fetchPath?: (
        args: string[]
    ) => Promise<{ path: [number, number][]; direction: [string, number][] }>;
    pathParams?: string[];
}

let previous_route = leaflet.polyline([leaflet.latLng(0, 0)]);

function draw_path(map: leaflet.Map, path: [number, number][]) {
    const points_list = path.map((p) => leaflet.latLng(p[0], p[1]));
    previous_route.remove();
    previous_route = leaflet
        .polyline(points_list, { color: 'blue', fillColor: 'blue', weight: 6 })
        .addTo(map);
}

export default function MapContainer({
    overlayImage,
    bounds,
    center,
    fetchNodes,
    fetchEdges,
    fetchPath,
    pathParams = [],
}: MapContainerProps) {
    const mapRef = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
        if (!mapRef.current) return;

        const map = leaflet.map(mapRef.current).setView(center, 19);

        leaflet
            .tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 25,
                attribution:
                    "&copy; <a href='http://www.openstreetmap.org/copyright'>OpenStreetMap</a>",
            })
            .addTo(map);

        leaflet
            .imageOverlay(overlayImage, bounds, {
                opacity: 0.9,
                interactive: true,
            })
            .addTo(map);

        // map.on('click', (e) => {
        //     console.log('Clicked location:', [e.latlng.lat, e.latlng.lng]);
        // });

        if (fetchPath) {
            fetchPath(pathParams ?? []).then((value) => {
                draw_path(map, value.path);
            });
        }

        return () => {
            map.remove();
        };
    }, [overlayImage, bounds, center, fetchNodes, fetchEdges, fetchPath, pathParams]);

    return <div ref={mapRef} style={{ height: '100%', width: '100%' }} />;
}
