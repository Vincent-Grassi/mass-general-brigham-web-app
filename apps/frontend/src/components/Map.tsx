import { useEffect, useRef } from 'react';
import leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';
import floor from './../../public/Chestnut.svg';
import { fetchChestnutPath } from '@/components/backend/pathfinding.ts';

interface MapProps {
    parkingID: number;
    departmentID: number;
}

let previous_route = leaflet.polyline([leaflet.latLng(0, 0)]);
function draw_path(map: leaflet.Map, path: leaflet.LatLng[]) {
    const points_list: leaflet.LatLng[] = [];
    for (let i = 0; i < path.length; i++) {
        points_list.push(leaflet.latLng(path[i][0], path[i][1]));
    }
    previous_route.remove();
    previous_route = leaflet
        .polyline(points_list, { color: 'blue', fillColor: 'blue', weight: 6 })
        .addTo(map);
}

export default function Map({ parkingID, departmentID }: MapProps) {
    const mapRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        if (mapRef.current) {
            const map = leaflet
                .map(mapRef.current)
                .setView([42.32578125688653, -71.14968776471345], 19);

            const imageUrl = floor;
            const latLngBounds: [number, number][] = [
                [42.32791996342603, -71.15113540939724],
                [42.32490187550619, -71.14515578962148],
            ];
            leaflet
                .imageOverlay(imageUrl, latLngBounds, {
                    opacity: 1,
                    interactive: true,
                })
                .addTo(map);

            // For finding point
            map.on('click', function (e) {
                const node: [number, number] = [e.latlng.lat, e.latlng.lng];
                console.log('Clicked location:', node);
            });

            // OPen Street Map Tile
            leaflet
                .tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    maxZoom: 25,
                    attribution:
                        "&copy; <a href='http://www.openstreetmap.org/copyright'>OpenStreetMap</a>",
                })
                .addTo(map);

            async function getData() {
                return await fetchChestnutPath([
                    '20',
                    parkingID.toString(),
                    '3',
                    departmentID.toString(),
                ]);
            }
            getData().then((result) => {
                console.log('result', result);
                draw_path(map, result);
            });

            return () => {
                map.remove();
            };
        }
    }, [parkingID, departmentID]);

    return <div id="map" ref={mapRef} style={{ height: '100vh', width: '100%' }}></div>;
}
