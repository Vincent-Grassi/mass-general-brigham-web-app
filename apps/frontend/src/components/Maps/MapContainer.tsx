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
    mapType: 'path' | 'graph';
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

function draw_nodes(map: leaflet.Map, nodes: Node[]) {
    let isDragging = false;
    nodes.forEach((node) => {
        const circle = leaflet
            .circle([node.latitude, node.longitude], {
                color: 'red',
                fillColor: '#f03',
                fillOpacity: 0.5,
                radius: 1,
            })
            .addTo(map);
        // circle.bindTooltip(node.id, { permanent: true, direction: 'top' }).openTooltip();
        // circle.bindTooltip(node.latitude.toString() + ' ' + node.longitude.toString());
        const tooltip = circle
            .bindTooltip(`${node.latitude}, ${node.longitude}`, {
                // permanent: true,
                direction: 'top',
            })
            .getTooltip();
        circle.on('mousedown', (e) => {
            isDragging = true;
            map.dragging.disable();
            // circle.bindTooltip('hi').addTo(map);
        });
        circle.on('mousemove', (e) => {
            if (isDragging) {
                const { lat, lng } = e.latlng;
                circle.setLatLng(e.latlng);
                node.latitude = lat;
                node.longitude = lng;
                if (tooltip) {
                    tooltip.setContent(node.id + ' ' + `${lat}, ${lng}`);
                    tooltip.setLatLng(e.latlng);
                }
            }
        });
        circle.on('mouseup', () => {
            isDragging = false;
            map.dragging.disable();
            // circle.bindTooltip('hi');
            map.dragging.enable();
            // circle.bindTooltip('bye').addTo(map);
            console.log(nodes);
        });
    });
}

function draw_edges(map: leaflet.Map, edges: Edge[], nodes: Node[]) {
    const nodeMap: Record<string, Node> = {};
    nodes.forEach((n) => (nodeMap[n.id] = n));

    edges.forEach((edge) => {
        const origin = nodeMap[edge.originID];
        const dest = nodeMap[edge.destinationID];
        if (origin && dest) {
            leaflet
                .polyline(
                    [
                        [origin.latitude, origin.longitude],
                        [dest.latitude, dest.longitude],
                    ],
                    { color: 'red', weight: 2, opacity: 0.7, dashArray: [5, 9], dashOffset: '0' }
                )
                .addTo(map);
        }
    });
}

export default function MapContainer({
    mapType,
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

        map.on('click', (e) => {
            console.log('Clicked location:', [e.latlng.lat, e.latlng.lng]);
        });

        fetchNodes().then((nodes) => {
            if (mapType === 'graph' && fetchEdges) {
                draw_nodes(map, nodes);
                fetchEdges().then((edges) => {
                    draw_edges(map, edges, nodes);
                });
            }

            if (mapType === 'path' && fetchPath) {
                fetchPath(pathParams ?? []).then((value) => {
                    draw_path(map, value.path);
                });
            }
        });

        return () => {
            map.remove();
        };
    }, [mapType, overlayImage, bounds, center, fetchNodes, fetchEdges, fetchPath, pathParams]);

    return <div ref={mapRef} style={{ height: '100%', width: '100%' }} />;
}
