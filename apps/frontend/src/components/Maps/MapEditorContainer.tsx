import { useState, useEffect, useRef } from 'react';
import leaflet from 'leaflet';
import 'leaflet/dist/leaflet.css';

interface Node {
    id: string;
    latitude: number;
    longitude: number;
    floor: number;
    building: string;
    outside: boolean;
    type?: string;
    aliases?: string[];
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

// if node moves, call a re-draw function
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

        // tooltip info based on lat and lng
        const generateTooltipContent = (lat: number, lng: number) => {
            return `
                <strong>ID:</strong> ${node.id}<br>
                <strong>Latitude:</strong> ${lat.toFixed(6)}<br>
                <strong>Longitude:</strong> ${lng.toFixed(6)}<br>
                <strong>Floor:</strong> ${node.floor}<br>
                <strong>Building:</strong> ${node.building}<br>
                <strong>Outside:</strong> ${node.outside}<br>
                <strong>Type:</strong> ${node.type}<br>
                <strong>Aliases:</strong> ${node.aliases}
            `;
        };

        const tooltip = circle
            .bindTooltip(generateTooltipContent(node.latitude, node.longitude), {
                direction: 'top',
                sticky: true,
                opacity: 0.9,
            })
            .getTooltip();

        circle.on('mouseover', () => {
            if (!isDragging && tooltip) {
                tooltip.setContent(generateTooltipContent(node.latitude, node.longitude));
            }
        });

        circle.on('mousedown', () => {
            isDragging = true;
            map.dragging.disable();
        });

        circle.on('mousemove', (e) => {
            if (isDragging) {
                const { lat, lng } = e.latlng;
                circle.setLatLng(e.latlng);
                node.latitude = lat;
                node.longitude = lng;

                if (tooltip) {
                    tooltip.setContent(generateTooltipContent(lat, lng));
                    tooltip.setLatLng(e.latlng);
                }

                // when nodes, coordinates are updated, also update polylines on callback
                if (onNodeMove) onNodeMove();
            }
        });

        circle.on('mouseup', () => {
            isDragging = false;
            map.dragging.enable();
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
        map.zoomControl.setPosition('topright');

        const zoomControlContainer = map.zoomControl.getContainer();
        if (zoomControlContainer) {
            zoomControlContainer.style.top = '35px';
            zoomControlContainer.style.right = '1010px';
        }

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

        let edgePolylines: { edge: Edge; polyline: leaflet.Polyline }[] = [];

        edgePolylines = draw_edges(map, edges, nodes);
        const nodeMap: Record<string, Node> = {};
        nodes.forEach((node) => {
            nodeMap[node.id] = node;
        });

        draw_nodes(map, nodes, () => {
            // this function is given to draw Nodes as a call back, it needs to know nodes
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
