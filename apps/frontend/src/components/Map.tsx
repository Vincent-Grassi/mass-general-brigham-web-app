import { useEffect, useRef } from 'react';
import leaflet from 'leaflet';
import { Graph } from '../../../backend/src/features/pathfinding.ts';
import 'leaflet/dist/leaflet.css';
import floor1 from './../../public/Chestnut_Hill_Floor_1.png';

type MapProps = {
    path: [number, number][];
};

const floor_one_nodes = [
    { id: 1, connected: [2], coords: [42.32575424052735, -71.14985774481117] },
    { id: 2, connected: [3, 6], coords: [42.32580876070927, -71.14985774481117] },
    { id: 3, connected: [2, 4], coords: [42.32581470836263, -71.14977994040747] },
    { id: 4, connected: [3, 5], coords: [42.32583056876881, -71.14975311130276] },
    { id: 5, connected: [4, 6], coords: [42.32589797545052, -71.1497584771237] },
    { id: 6, connected: [2, 5, 7], coords: [42.325898966724715, -71.14986445208734] },
    { id: 7, connected: [8, 9], coords: [42.32595447805454, -71.1498483546245] },
    { id: 8, connected: [7, 10], coords: [42.32599016388356, -71.14986176917688] },
    { id: 9, connected: [7, 10], coords: [42.32595546932784, -71.14997042705099] },
    { id: 10, connected: [8, 9, 11, 14], coords: [42.32600106788281, -71.14997981723766] },
    { id: 11, connected: [12, 10, 13], coords: [42.32598421624679, -71.15006298746229] },
    { id: 12, connected: [11], coords: [42.325971329698525, -71.15006164600706] },
    { id: 13, connected: [11], coords: [42.32598719006526, -71.15009384093273] },
    { id: 14, connected: [10, 15], coords: [42.32617057526485, -71.14997579287194] },
    { id: 15, connected: [14, 16], coords: [42.32617354907449, -71.14978530622842] },
    { id: 16, connected: [15, 17], coords: [42.32617354907449, -71.14964177051816] },
    { id: 17, connected: [16, 18], coords: [42.32612894191508, -71.14964177051816] },
    { id: 18, connected: [19], coords: [42.326127950644526, -71.14934530891098] },
    { id: 19, connected: [18], coords: [42.32594654786755, -71.14934396745574] },
];

const floor_one_graph = new Graph(floor_one_nodes.length);
let floor_one_graph_populated = false;

function populate_floor_one_graph() {
    if (!floor_one_graph_populated) {
        for (const node of floor_one_nodes) {
            floor_one_graph.add_node(node.id, node.coords[0], node.coords[1]);
        }
        for (const node of floor_one_nodes) {
            for (const connection of node.connected) {
                floor_one_graph.add_edge(node.id, connection);
            }
        }
    }
    floor_one_graph_populated = true;
}

export default function Map() {
    const mapRef = useRef<HTMLDivElement | null>(null);

    populate_floor_one_graph();

    useEffect(() => {
        if (mapRef.current) {
            const map = leaflet
                .map(mapRef.current)
                .setView([42.32598125688653, -71.14968776471345], 20);

            const imageUrl = floor1;
            const latLngBounds: [number, number][] = [
                [42.326195221363406, -71.15011538462956],
                [42.32574733457765, -71.14923035707898],
                [42.32574733457765, -71.14923035707898],
            ];

            const overlay = leaflet
                .imageOverlay(imageUrl, latLngBounds, {
                    opacity: 0.8,
                    interactive: true,
                })
                .addTo(map);

            // For finding point
            /*
            map.on('click', function (e) {
                const node: [number, number] = [e.latlng.lat, e.latlng.lng];
                console.log('Clicked location:', node);
            });
             */

            // OPen Street Map Tile
            leaflet
                .tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    maxZoom: 25,
                    attribution:
                        "&copy; <a href='http://www.openstreetmap.org/copyright'>OpenStreetMap</a>",
                })
                .addTo(map);

            // // Go past Leaflet Pixels
            // leaflet
            //     .gridLayer({
            //         maxZoom: 22,
            //     })
            //     .addTo(map);

            floor_one_graph.getNodes().forEach((node) => {
                leaflet
                    .circle(leaflet.latLng([node.getLatitude(), node.getLongitude()]), {
                        color: 'red',
                        fillColor: '#f03',
                        fillOpacity: 0.5,
                        radius: 1,
                    })
                    .addTo(map);
            });

            floor_one_graph.getNodes().forEach((node) => {
                floor_one_graph.get_neighbors(node).forEach((neighbor) => {
                    leaflet
                        .polyline(
                            [
                                [leaflet.latLng(node.getLatitude(), node.getLongitude())],
                                [leaflet.latLng(neighbor.getLatitude(), neighbor.getLongitude())],
                            ],
                            {
                                color: 'green',
                                fillColor: 'green',
                                weight: 3,
                            }
                        )
                        .addTo(map);
                });
            });

            // Cleanup on unmount
            return () => {
                map.remove();
            };
        }
    }, []);

    return <div id="map" ref={mapRef} style={{ height: '100vh', width: '100%' }}></div>;
}
