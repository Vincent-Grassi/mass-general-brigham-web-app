// import { useEffect, useRef } from 'react';
// import leaflet from 'leaflet';
// import { Graph } from '../../../backend/src/features/pathfinding.ts';
// import { PathfindingNode, premade_nodes } from '../../../backend/src/features/pathfindingNode.ts';
// import 'leaflet/dist/leaflet.css';
// import floor from './../../public/partriotplace-20-1-22-3.png';
// interface MapProps {
//     parkingID: number;
//     departmentID: number;
// }
//
// const floor_one_nodes = [
//     { id: 1, connected: [], coords: [42.09287932585067, -71.26548708629825] },
//     { id: 2, connected: [], coords: [42.092802797066255, -71.26553479318852] },
//     { id: 3, connected: [], coords: [42.092446616579025, -71.26632648442099] },
//     { id: 4, connected: [], coords: [42.09257001948173, -71.26661106790493] },
//     { id: 5, connected: [], coords: [42.09265991767667, -71.26673843626864] },
//     { id: 6, connected: [], coords: [42.09252290737345, -71.26685438533174] },
//     { id: 7, connected: [], coords: [42.09250696911861, -71.26681962632223] },
//     { id: 8, connected: [], coords: [42.09249106956309, -71.26683767699559] },
//     { id: 9, connected: [], coords: [42.09239551481255, -71.2669572411527] },
//     { id: 10, connected: [], coords: [42.09246019973989, -71.26703773885625] },
// ];
//
// const floor_one_graph = new Graph(floor_one_nodes.length + 1);
// let floor_one_graph_populated = false;
//
// function populate_floor_one_graph() {
//     if (!floor_one_graph_populated) {
//         for (const node of floor_one_nodes) {
//             floor_one_graph.add_node(node.id, node.coords[0], node.coords[1]);
//         }
//         for (const node of floor_one_nodes) {
//             for (const connection of node.connected) {
//                 floor_one_graph.add_edge(node.id, connection);
//             }
//         }
//     }
//     floor_one_graph_populated = true;
// }
//
// const paths: leaflet.Polyline[] = [];
//
// let previous_route = leaflet.polyline([leaflet.latLng(0, 0)]);
//
// function draw_path(map: leaflet.Map, start_node: PathfindingNode, end_node: PathfindingNode) {
//     const path = floor_one_graph.find_path(20, start_node.getID());
//     const path2 = floor_one_graph.find_path(start_node.getID(), 3);
//     const path3 = floor_one_graph.find_path(3, end_node.getID());
//     // const path = floor_one_graph.find_path(4, end_node.getID());
//     path.push(...path2, ...path3); //pushes every item into path
//     const points_list: leaflet.LatLng[] = [];
//     for (let i = 0; i < path.length; i++) {
//         points_list.push(leaflet.latLng(path[i][0], path[i][1]));
//     }
//     previous_route.remove();
//     previous_route = leaflet
//         .polyline(points_list, { color: 'blue', fillColor: 'blue', weight: 6 })
//         .addTo(map);
// }
//
// let starting_node: PathfindingNode = premade_nodes.not_found;
// function set_starting_node(node: PathfindingNode, map: leaflet.Map) {
//     console.log(`Set ${node.getID()} as starting node`);
//     previous_route.remove();
//     if (!(starting_node === node)) {
//         starting_node = node;
//     } else {
//         starting_node = premade_nodes.not_found;
//     }
// }
//
// let ending_node: PathfindingNode = premade_nodes.not_found;
// function set_ending_node(node: PathfindingNode, map: leaflet.Map) {
//     console.log(`Set ${node.getID()} as ending node`);
//     previous_route.remove();
//     if (!(ending_node === node)) {
//         ending_node = node;
//         draw_path(map, starting_node, ending_node);
//     } else {
//         ending_node = premade_nodes.not_found;
//     }
// }
//
// export default function Map1({ parkingID, departmentID }: MapProps) {
//     const mapRef = useRef<HTMLDivElement | null>(null);
//
//     populate_floor_one_graph();
//
//     useEffect(() => {
//         if (mapRef.current) {
//             const map = leaflet.map(mapRef.current).setView([42.09272, -71.26613], 19);
//
//             const imageUrl = floor;
//             const latLngBounds: [number, number][] = [
//                 [42.09396963349228, -71.26767853445804], // NW (top-left)
//                 [42.09151655785644, -71.26522545882219], // SE (bottom-right)
//             ];
//
//             const overlay = leaflet
//                 .imageOverlay(imageUrl, latLngBounds, {
//                     opacity: 0.4,
//                     interactive: true,
//                 })
//                 .addTo(map);
//
//             // For finding point
//
//             map.on('click', function (e) {
//                 const node: [number, number] = [e.latlng.lat, e.latlng.lng];
//                 console.log('Clicked location:', node);
//             });
//
//             // OPen Street Map Tile
//             // leaflet
//             //     .tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
//             //         maxZoom: 25,
//             //         attribution:
//             //             "&copy; <a href='http://www.openstreetmap.org/copyright'>OpenStreetMap</a>",
//             //     })
//             //     .addTo(map);
//
//             floor_one_graph.getNodes().forEach((node) => {
//                 leaflet
//                     .circle(leaflet.latLng([node.getLatitude(), node.getLongitude()]), {
//                         color: 'red',
//                         fillColor: '#f03',
//                         fillOpacity: 0.5,
//                         radius: 1,
//                     })
//                     .addTo(map);
//                 // if (node.getID() == parkingID) {
//                 //     set_starting_node(node, map);
//                 // }
//                 // if (node.getID() == departmentID) {
//                 //     set_ending_node(node, map);
//                 // }
//                 // .on('click', () => {
//                 //         if (
//                 //             !(starting_node.getID() >= 0) ||
//                 //             starting_node.getID() == node.getID()
//                 //         ) {
//                 //             set_starting_node(node, map);
//                 //         } else {
//                 //             set_ending_node(node, map);
//                 //         }
//                 //     });
//             });
//             //
//             // floor_one_graph.getNodes().forEach((node) => {
//             //     floor_one_graph.get_neighbors(node).forEach((neighbor) => {
//             //         const point_list = [
//             //             new leaflet.LatLng(node.getLatitude(), node.getLongitude()),
//             //             new leaflet.LatLng(neighbor.getLatitude(), neighbor.getLongitude()),
//             //         ];
//             //         leaflet
//             //             .polyline(point_list, {
//             //                 color: 'green',
//             //                 fillColor: 'green',
//             //                 weight: 3,
//             //             })
//             //             .addTo(map);
//             //         console.log(`Added line between ${node.getID()} and ${neighbor.getID()}`);
//             //     });
//             // });
//             // draw_path(
//             //     map,
//             //     floor_one_graph.find_node_by_id(parkingID),
//             //     floor_one_graph.find_node_by_id(departmentID)
//             // );
//             // Cleanup on unmount
//             return () => {
//                 map.remove();
//             };
//         }
//     }, [parkingID, departmentID]);
//
//     return <div id="map" ref={mapRef} style={{ height: '100vh', width: '100%' }}></div>;
// }

import { useEffect, useRef } from 'react';
import leaflet from 'leaflet';
import { Graph } from '../../../backend/src/features/pathfindingGraph';
import { PathfindingNode, premade_nodes } from '../../../backend/src/features/pathfindingNode';
import 'leaflet/dist/leaflet.css';
import floor1 from './../../public/Chestnut_Hill_Floor_1.png';
import floor from './../../public/Chestnut.svg';
import axios from 'axios';

interface MapProps {
    parkingID: number;
    departmentID: number;
}

const floor_one_nodes = [
    { id: 1, connected: [2, 21], coords: [42.326125956673934, -71.14954124352505] },
    { id: 2, connected: [3, 6], coords: [42.32605463857033, -71.14954253562355] },
    { id: 3, connected: [2, 4], coords: [42.326048697169476, -71.14963935787509] },
    { id: 4, connected: [3, 5], coords: [42.32602371711803, -71.14965523274617] },
    { id: 5, connected: [4, 6], coords: [42.32591773555777, -71.14965247088614] },
    { id: 6, connected: [2, 5, 7], coords: [42.325936610166465, -71.14953709865127] },
    { id: 7, connected: [8, 9], coords: [42.325841448972675, -71.14953714570686] },
    { id: 8, connected: [7, 10], coords: [42.32578593751059, -71.1495264011856] },
    { id: 9, connected: [7, 10], coords: [42.325843431523985, -71.1493867224093] },
    { id: 10, connected: [8, 9, 11, 14], coords: [42.325787920063654, -71.1493746348229] },
    { id: 11, connected: [12, 10, 13], coords: [42.32579386772246, -71.149272561871] },
    { id: 12, connected: [11], coords: [42.32583451004258, -71.14926450348007] },
    { id: 13, connected: [11, 24], coords: [42.32579485899886, -71.14920137941772] },
    { id: 14, connected: [10, 15], coords: [42.32551432715059, -71.14936120417136] },
    { id: 15, connected: [14, 16], coords: [42.32550967783563, -71.14959745031476] },
    { id: 16, connected: [15, 17], coords: [42.325501747587936, -71.14978279330637] },
    { id: 17, connected: [16, 18], coords: [42.32557212850129, -71.14978279330637] },
    { id: 18, connected: [19], coords: [42.3255628104679, -71.15014810702897] },
    { id: 19, connected: [18], coords: [42.32583640317007, -71.15016690994115] },

    { id: 20, connected: [21], coords: [42.32628466175412, -71.14958300403669] },
    { id: 21, connected: [20, 1, 22], coords: [42.326177604644755, -71.14957225951542] },
    { id: 22, connected: [21, 23], coords: [42.32618156972612, -71.14930633261443] },
    { id: 23, connected: [22, 24], coords: [42.326189499888116, -71.14902966119217] },
    { id: 24, connected: [13, 23, 25], coords: [42.325804885879755, -71.14906995314688] },
    { id: 25, connected: [24, 26], coords: [42.325503537178705, -71.14916933996847] },
    { id: 26, connected: [25, 27, 29], coords: [42.325418286955305, -71.15028408404842] },
    { id: 27, connected: [26, 28], coords: [42.32534096688533, -71.15026528113624] },
    { id: 28, connected: [27], coords: [42.3253532257397, -71.14977991896399] },
    { id: 29, connected: [26, 30], coords: [42.32590637857449, -71.15035663701599] },
    { id: 30, connected: [29, 31], coords: [42.32607489503904, -71.1503217173219] },
    { id: 31, connected: [30, 32], coords: [42.326364345795135, -71.15031097280065] },
    { id: 32, connected: [31, 33], coords: [42.326385360673264, -71.14998863716306] },
    { id: 33, connected: [32], coords: [42.32626442597072, -71.14986776129898] },
];

const floor_one_graph = new Graph(floor_one_nodes.length);
let floor_one_graph_populated = false;

function populate_floor_one_graph() {
    if (!floor_one_graph_populated) {
        for (const node of floor_one_nodes) {
            const newNode = new PathfindingNode(
                node.id.toString(),
                node.coords[0],
                node.coords[1],
                1,
                'chestnut',
                false,
                'node'
            );
            floor_one_graph.add_node(newNode);
        }
        for (const node of floor_one_nodes) {
            for (const connection of node.connected) {
                floor_one_graph.add_edge(node.id.toString(), connection.toString());
            }
        }
        floor_one_graph_populated = true;
    }
}

let previous_route = leaflet.polyline([leaflet.latLng(0, 0)]);
function draw_path(map: leaflet.Map, start_node: PathfindingNode, end_node: PathfindingNode) {
    const path = floor_one_graph.find_path('20', start_node.getID());
    const path2 = floor_one_graph.find_path(start_node.getID(), '3');
    const path3 = floor_one_graph.find_path('3', end_node.getID());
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

const fetchChestnutNodes = async () => {
    try {
        const response = await axios.get('/chestnut1nodes');
        console.log('Fetched nodes:', response.data);
    } catch (error) {
        console.error('Error fetching nodes:', error);
    }
};

export default function Map({ parkingID, departmentID }: MapProps) {
    const mapRef = useRef<HTMLDivElement | null>(null);
    fetchChestnutNodes();
    populate_floor_one_graph();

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

            const overlay = leaflet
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

            floor_one_graph.getNodes().forEach((node) => {
                const circle = leaflet
                    .circle(leaflet.latLng([node.getLatitude(), node.getLongitude()]), {
                        color: 'red',
                        fillColor: '#f03',
                        fillOpacity: 0.5,
                        radius: 1,
                    })
                    .addTo(map);
                circle
                    .bindTooltip(node.getID(), { permanent: true, direction: 'top' })
                    .openTooltip();
            });

            floor_one_graph.getEdges().forEach((edge) => {
                const nodeA = edge.getNodeA();
                const nodeB = edge.getNodeB();

                const edgeLine = leaflet
                    .polyline(
                        [
                            [nodeA.getLatitude(), nodeA.getLongitude()],
                            [nodeB.getLatitude(), nodeB.getLongitude()],
                        ],
                        {
                            color: 'red',
                            weight: 1,
                            opacity: 0.5,
                        }
                    )
                    .addTo(map);
            });

            // draw_path(
            //     map,
            //     floor_one_graph.find_node_by_id(parkingID.toString()),
            //     floor_one_graph.find_node_by_id(departmentID.toString())
            // );
            // Cleanup on unmount
            return () => {
                map.remove();
            };
        }
    }, [parkingID, departmentID]);

    return <div id="map" ref={mapRef} style={{ height: '100vh', width: '100%' }}></div>;
}
