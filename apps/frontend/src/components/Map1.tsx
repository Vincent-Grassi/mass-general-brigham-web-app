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
//     { id: 1, connected: [2], coords: [42.092325263502374, -71.26643953976514] },
//     { id: 2, connected: [3], coords: [42.09239391191179, -71.2663093166747] },
//     { id: 3, connected: [2], coords: [42.09244672031595, -71.26620166004217] },
//     { id: 4, connected: [3, 5], coords: [42.09250636596044, -71.26599259030216] },
//     { id: 5, connected: [4, 6], coords: [42.09258203533602, -71.26574232121449] },
//     { id: 6, connected: [2, 5, 7], coords: [42.09264064969599, -71.26556719877235] },
//     { id: 7, connected: [8, 9], coords: [42.09268893011133, -71.26552467798457] },
//     { id: 8, connected: [7, 10], coords: [42.09275615563234, -71.26561973685041] },
//     { id: 9, connected: [7, 10], coords: [42.092818272839814, -71.26557400994359] },
//     { id: 10, connected: [8, 9, 11, 14], coords: [42.092802797066255, -71.26553479318852] },
//     { id: 11, connected: [12, 10, 13], coords: [42.09287932585067, -71.26548708629825] },
//     { id: 12, connected: [11], coords: [42.09257579087317, -71.26620964332261] },
//     { id: 13, connected: [11, 24], coords: [42.09272308389815, -71.26626765003955] },
//     { id: 14, connected: [10, 15], coords: [42.092709747841155, -71.26633249429295] },
//     { id: 15, connected: [14, 16], coords: [42.09283056315, -71.26630153010544] },
//     { id: 16, connected: [15, 17], coords: [42.092847085392386, -71.26627274782572] },
//     { id: 17, connected: [16, 18], coords: [42.0930923939284, -71.26634985275533] },
//     { id: 18, connected: [19], coords: [42.093084930532655, -71.26637340326018] },
//     { id: 19, connected: [18], coords: [42.093126227601026, -71.26639211866626] },
//     { id: 20, connected: [21], coords: [42.09317091427646, -71.26640494826489] },
//     { id: 21, connected: [20, 1, 22], coords: [42.326177604644755, -71.14957225951542] },
//     { id: 22, connected: [20, 1, 22], coords: [42.093139262021474, -71.26651728628097] },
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
//     console.log(
//         'Nodes in graph:',
//         floor_one_graph.getNodes().map((n) => n.getID())
//     );
//
//     useEffect(() => {
//         if (mapRef.current) {
//             const map = leaflet.map(mapRef.current).setView([42.09272, -71.26613], 19);
//
//             const imageUrl = floor;
//             const latLngBounds: [number, number][] = [
//                 [42.09396963349228, -71.26767853445804],
//                 [42.09151655785644, -71.26522545882219],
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
//             floor_one_graph.getNodes().forEach((node) => {
//                 console.log(node.getID());
//                 leaflet
//                     .circle(leaflet.latLng([node.getLatitude(), node.getLongitude()]), {
//                         color: 'red',
//                         fillColor: '#f03',
//                         fillOpacity: 0.5,
//                         radius: 1,
//                     })
//                     .addTo(map);
//             });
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
import { PathfindingNode, premade_nodes } from '../../../backend/src/features/pathfindingNode.ts';
import 'leaflet/dist/leaflet.css';
import floor from './../../public/partriotplace-20-1-22-3.png';
interface MapProps {
    parkingID: number;
    departmentID: number;
}

const floor_one_nodes = [
    { id: 1, connected: [2], coords: [42.092325263502374, -71.26643953976514] },
    { id: 2, connected: [1, 3], coords: [42.09239391191179, -71.2663093166747] },
    { id: 3, connected: [2, 4, 12], coords: [42.09244672031595, -71.26620166004217] },
    { id: 4, connected: [3, 5], coords: [42.09250636596044, -71.26599259030216] },
    { id: 5, connected: [4, 6], coords: [42.09258203533602, -71.26574232121449] },
    { id: 6, connected: [5, 7, 8], coords: [42.09264064969599, -71.26556719877235] },
    { id: 7, connected: [6], coords: [42.09268893011133, -71.26552467798457] },
    { id: 8, connected: [6, 9], coords: [42.09275615563234, -71.26561973685041] },
    { id: 9, connected: [8, 10], coords: [42.092818272839814, -71.26557400994359] },
    { id: 10, connected: [9, 11], coords: [42.092802797066255, -71.26553479318852] },
    { id: 11, connected: [10], coords: [42.09287932585067, -71.26548708629825] },
    { id: 12, connected: [3, 13], coords: [42.09257579087317, -71.26620964332261] },
    { id: 13, connected: [12, 14, 15], coords: [42.09272308389815, -71.26626765003955] },
    { id: 14, connected: [13], coords: [42.092709747841155, -71.26633249429295] },
    { id: 15, connected: [13, 16], coords: [42.09283056315, -71.26630153010544] },
    { id: 16, connected: [15, 17], coords: [42.092847085392386, -71.26627274782572] },
    { id: 17, connected: [16, 18], coords: [42.0930923939284, -71.26634985275533] },
    { id: 18, connected: [19], coords: [42.093084930532655, -71.26637340326018] },
    { id: 19, connected: [18, 20], coords: [42.093126227601026, -71.26639211866626] },
    { id: 20, connected: [19, 21], coords: [42.09317091427646, -71.26640494826489] },
    { id: 21, connected: [20], coords: [42.093139262021474, -71.26651728628097] },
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
    populate_floor_one_graph();

    useEffect(() => {
        if (mapRef.current) {
            const map = leaflet.map(mapRef.current).setView([42.09272, -71.26613], 19);

            const imageUrl = floor;
            const latLngBounds: [number, number][] = [
                [42.09396963349228, -71.26767853445804],
                [42.09151655785644, -71.26522545882219],
            ];

            const overlay = leaflet
                .imageOverlay(imageUrl, latLngBounds, {
                    opacity: 0.4,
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
