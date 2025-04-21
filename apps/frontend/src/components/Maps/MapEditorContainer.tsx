import { useState, useEffect, useRef } from 'react';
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
    nodes: Node[];
    edges: Edge[];
}

// if node moves, redraw edges on call back
function draw_nodes(map: leaflet.Map, nodes: Node[], onNodeMove?: () => void) {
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
                if (onNodeMove) onNodeMove(); // when nodes, coordinates are updated, also update polylines
            }
        });
        circle.on('mouseup', () => {
            isDragging = false;
            map.dragging.disable();
            // circle.bindTooltip('hi');
            map.dragging.enable();
            // circle.bindTooltip('bye').addTo(map);
            // console.log(nodes);
        });
    });
}

function draw_edges(map: leaflet.Map, edges: Edge[], nodes: Node[]) {
    const nodeMap: Record<string, Node> = {};
    nodes.forEach((n) => (nodeMap[n.id] = n));
    const polylines: { edge: Edge; polyline: leaflet.Polyline }[] = [];

    edges.forEach((edge) => {
        const origin = nodeMap[edge.originID];
        const dest = nodeMap[edge.destinationID];
        if (origin && dest) {
            const polyline = leaflet
                .polyline(
                    [
                        [origin.latitude, origin.longitude],
                        [dest.latitude, dest.longitude],
                    ],
                    { color: 'red', weight: 2, opacity: 0.7, dashArray: [5, 9], dashOffset: '0' }
                )
                .addTo(map);
            polylines.push({ edge, polyline });
        }
    });
    return polylines;
}

export default function MapEditorContainer({
    overlayImage,
    bounds,
    center,
    nodes,
    edges,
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

        let edgePolylines: { edge: Edge; polyline: leaflet.Polyline }[] = [];

        edgePolylines = draw_edges(map, edges, nodes);
        const nodeMap: Record<string, Node> = {};
        nodes.forEach((node) => {
            nodeMap[node.id] = node;
        });

        draw_nodes(map, nodes, () => {
            // this function is given to draw Nodes
            edgePolylines.forEach(({ edge, polyline }) => {
                // all the inital lines that were drawn
                const origin = nodes.find((n) => n.id === edge.originID); // get the node associated with origin id
                const dest = nodes.find((n) => n.id === edge.destinationID); // get the node associated with destination id
                if (origin && dest) {
                    polyline.setLatLngs([
                        // re-draw that edge line for new coordinates
                        [origin.latitude, origin.longitude],
                        [dest.latitude, dest.longitude],
                    ]);
                }
            });
        });

        return () => {
            map.remove();
        };
    }, [nodes, edges]);

    return <div ref={mapRef} className="z-0" style={{ height: '100%', width: '100%' }} />;
}
