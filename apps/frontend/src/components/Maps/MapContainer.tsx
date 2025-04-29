import { useEffect, useRef } from 'react';
import leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { antPath } from 'leaflet-ant-path/dist/leaflet-ant-path';
import { useAlgoContext, usePathContext, usePointContext } from '@/components/contexts/context.ts';
import isEqual from 'lodash.isequal';
import { fetchPath } from '@/components/backend/pathfinding.ts';
import { PathfindingNode } from 'common/src/pathfindingNode.ts';

interface MapContainerProps {
    overlayImage: string;
    bounds: [[number, number], [number, number]];
    center: [number, number];
    pathParams?: string[];
    floor?: number;
    building: string;
}

let previous_route = leaflet.polyline([leaflet.latLng(0, 0)]);

function draw_path(map: leaflet.Map, path: PathfindingNode[], floor?: number) {
    let floorNodes: PathfindingNode[];
    const start: PathfindingNode = path[0];
    const destination: PathfindingNode = path[path.length - 1];

    if (floor) {
        floorNodes = path.filter((node) => node.m_floor === floor);
    } else {
        floorNodes = path;
    }
    const pointsList = floorNodes.map((node) => ({
        lat: node.m_latitude,
        lng: node.m_longitude,
    }));
    previous_route.remove();
    previous_route = antPath(pointsList, {
        delay: 2000, //speed
        dashArray: [10, 20],
        weight: 6,
        color: 'blue',
        pulseColor: 'white',
    }).addTo(map);
    antPath(pointsList, {
        delay: 2000, //speed
        dashArray: [1, 700],
        weight: 9,
        color: 'white',
        opacity: 0.5,
        pulseColor: 'blue',
    }).addTo(map);
    if (start.m_floor === floor) {
        const startCircle = leaflet
            .circle([start.m_latitude, start.m_longitude], {
                radius: 2,
                color: 'blue',
                fillOpacity: 0.5,
            })
            .addTo(map);

        startCircle
            .bindTooltip('Start', {
                permanent: true,
                direction: 'top',
                offset: [0, -8],
            })
            .openTooltip();
    }
    if (destination.m_floor === floor) {
        const endCircle = leaflet
            .circle([destination.m_latitude, destination.m_longitude], {
                radius: 2,
                color: 'red',
                fillOpacity: 0.5,
            })
            .addTo(map);
        endCircle
            .bindTooltip('Destination', {
                permanent: true,
                direction: 'top',
                offset: [0, -8],
            })
            .openTooltip();
    }
}

export default function MapContainer({
    overlayImage,
    bounds,
    center,
    pathParams = [],
    floor,
    building,
}: MapContainerProps) {
    const path = usePathContext();
    const point = usePointContext();
    const algoCont = useAlgoContext();
    const mapRef = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
        if (!mapRef.current) return;

        const map = leaflet.map(mapRef.current).setView(center, 19);

        // leaflet
        //     .tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        //         maxZoom: 25,
        //         attribution:
        //             "&copy; <a href='http://www.openstreetmap.org/copyright'>OpenStreetMap</a>",
        //     })
        //     .addTo(map);

        leaflet
            .imageOverlay(overlayImage, bounds, {
                opacity: 1,
                interactive: true,
            })
            .addTo(map);

        map.on('click', (e) => {
            console.log('Clicked location:', [e.latlng.lat, e.latlng.lng]);
        });

        fetchPath(pathParams ?? [], algoCont.algo, building).then((value) => {
            console.log(!isEqual(path.currentPath?.path, value.path));
            console.log('path', value.path);
            if (!isEqual(path.currentPath?.path, value.path)) path.setPath(value);
            draw_path(map!, path.currentPath!.path, floor);
            if (point.point) {
                leaflet
                    .circle([point.point![0], point.point![1]], {
                        color: '#033F73',
                        fillColor: '#033F73',
                        fillOpacity: 1,
                        radius: 1,
                    })
                    .addTo(map);
            }
        });

        return () => {
            map!.remove();
        };
    }, [overlayImage, bounds, center, fetchPath, pathParams]);

    return <div ref={mapRef} className="z-0" style={{ height: '100%', width: '100%' }} />;
}
