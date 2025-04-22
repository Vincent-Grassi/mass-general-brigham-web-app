import { useEffect, useRef } from 'react';
import leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { antPath } from 'leaflet-ant-path/dist/leaflet-ant-path';
import { useMapContext, usePathContext } from '@/components/contexts/context.ts';
import isEqual from 'lodash.isequal';

interface MapContainerProps {
    overlayImage: string;
    bounds: [[number, number], [number, number]];
    center: [number, number];
    fetchPath?: (
        args: string[]
    ) => Promise<{ path: [number, number][]; direction: [string, number, string][] }>;
    pathParams?: string[];
}

let previous_route = leaflet.polyline([leaflet.latLng(0, 0)]);

function draw_path(map: leaflet.Map, path: [number, number][]) {
    const points_list = path.map((p) => leaflet.latLng(p[0], p[1]));
    previous_route.remove();
    previous_route = antPath(points_list, {
        delay: 2000, //speed
        dashArray: [10, 20],
        weight: 6,
        color: 'blue',
        pulseColor: 'white',
    }).addTo(map);
}
let previous_params = [''];

export default function MapContainer({
    overlayImage,
    bounds,
    center,
    fetchPath,
    pathParams = [],
}: MapContainerProps) {
    const path = usePathContext();
    const mapcont = useMapContext();
    const mapRef = useRef<HTMLDivElement | null>(null);
    let map;

    useEffect(() => {
        if (!mapRef.current) return;
        console.log(mapcont.map);

        map = leaflet.map(mapRef.current).setView(center, 19);
        console.log('changed');
        if (!mapcont.map || previous_params == pathParams) {
            console.log('hi', pathParams, previous_params);
            previous_params = pathParams;
            mapcont.setMap(map!);
            console.log('map stored', mapcont.map);
            console.log('map changed', map);
        }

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
                console.log(!isEqual(path.currentPath?.path, value.path));
                if (!isEqual(path.currentPath?.path, value.path)) path.setPath(value);
                draw_path(map!, path.currentPath!.path);
            });
        }

        return () => {
            map!.remove();
        };
    }, [overlayImage, bounds, center, fetchPath, pathParams]);

    // useEffect(() => {
    //     console.log('changed');
    //     previous_params = pathParams;
    //     mapcont.setMap(map!);
    //     console.log('map stored', mapcont.map);
    // }, [map]);

    return <div ref={mapRef} style={{ height: '100%', width: '100%' }} />;
}
