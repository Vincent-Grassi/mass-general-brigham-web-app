import { useEffect, useRef } from 'react';
import leaflet from 'leaflet';
import { Graph } from '../../../backend/src/features/pathfinding.ts';
import { PathfindingNode, premade_nodes } from '../../../backend/src/features/pathfindingNode.ts';
import 'leaflet/dist/leaflet.css';
import floor1 from './../../public/Chestnut_Hill_Floor_1.png';
import floor from './../../public/Chestnut.svg';

interface MapProps {
    parkingID: number;
    departmentID: number;
}

const floor_one_nodes = [
    { id: 1, connected: [2, 25], coords: [42.32575424052735, -71.14985774481117] },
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
    { id: 20, connected: [21], coords: [42.326309264076336, -71.14951221682587] },
    { id: 21, connected: [20,22,23], coords: [42.326277476369484, -71.14987528752445] },
    { id: 22, connected: [21], coords: [42.3263536738661, -71.14989362106284] },
    { id: 23, connected: [21,24], coords: [42.326255053714725, -71.1501718820456] },
    { id: 24, connected: [23,25], coords: [42.32556141864511, -71.15011474633305] },
    { id: 25, connected: [24,26], coords: [42.32558186316628, -71.14963970109129] },
    { id: 26, connected: [1, 25], coords: [42.325579926073466, -71.14918734864156] },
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

const paths: leaflet.Polyline[] = [];

let previous_route = leaflet.polyline([leaflet.latLng(0, 0)]);

function draw_path(map: leaflet.Map, start_node: PathfindingNode, end_node: PathfindingNode) {
    const path = floor_one_graph.find_path(20, start_node.getID());
    const path2 = floor_one_graph.find_path(start_node.getID(), 3);
    const path3 = floor_one_graph.find_path(3, end_node.getID());
    // const path = floor_one_graph.find_path(4, end_node.getID());
    path.push(...path2, ...path3); //pushes every item into path
    const points_list: leaflet.LatLng[] = [];
    for (let i = 0; i < path.length; i++) {
        points_list.push(leaflet.latLng(path[i][0], path[i][1]));
    }
    previous_route.remove();
    previous_route = leaflet
        .polyline(points_list, { color: 'blue', fillColor: 'blue', weight: 6 })
        .addTo(map);
}

let starting_node: PathfindingNode = premade_nodes.not_found;
function set_starting_node(node: PathfindingNode, map: leaflet.Map) {
    console.log(`Set ${node.getID()} as starting node`);
    previous_route.remove();
    if (!(starting_node === node)) {
        starting_node = node;
    } else {
        starting_node = premade_nodes.not_found;
    }
}

let ending_node: PathfindingNode = premade_nodes.not_found;
function set_ending_node(node: PathfindingNode, map: leaflet.Map) {
    console.log(`Set ${node.getID()} as ending node`);
    previous_route.remove();
    if (!(ending_node === node)) {
        ending_node = node;
        draw_path(map, starting_node, ending_node);
    } else {
        ending_node = premade_nodes.not_found;
    }
}

export default function Map({ parkingID, departmentID }: MapProps) {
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

            // floor_one_graph.getNodes().forEach((node) => {
            //     leaflet
            //         .circle(leaflet.latLng([node.getLatitude(), node.getLongitude()]), {
            //             color: 'red',
            //             fillColor: '#f03',
            //             fillOpacity: 0.5,
            //             radius: 1,
            //         })
            //         .addTo(map)
            //     // if (node.getID() == parkingID) {
            //     //     set_starting_node(node, map);
            //     // }
            //     // if (node.getID() == departmentID) {
            //     //     set_ending_node(node, map);
            //     // }
            //     .on('click', () => {
            //             if (
            //                 !(starting_node.getID() >= 0) ||
            //                 starting_node.getID() == node.getID()
            //             ) {
            //                 set_starting_node(node, map);
            //             } else {
            //                 set_ending_node(node, map);
            //             }
            //         });
            // });

            // floor_one_graph.getNodes().forEach((node) => {
            //     floor_one_graph.get_neighbors(node).forEach((neighbor) => {
            //         const point_list = [
            //             new leaflet.LatLng(node.getLatitude(), node.getLongitude()),
            //             new leaflet.LatLng(neighbor.getLatitude(), neighbor.getLongitude()),
            //         ];
            //         leaflet
            //             .polyline(point_list, {
            //                 color: 'green',
            //                 fillColor: 'green',
            //                 weight: 3,
            //             })
            //             .addTo(map);
            //         console.log(`Added line between ${node.getID()} and ${neighbor.getID()}`);
            //     });
            // });
            draw_path(map, floor_one_graph.find_node_by_id(parkingID),floor_one_graph.find_node_by_id(departmentID))
            // Cleanup on unmount
            return () => {
                map.remove();
            };
        }
    }, [parkingID, departmentID]);

    return <div id="map" ref={mapRef} style={{ height: '100vh', width: '100%' }}></div>;
}
