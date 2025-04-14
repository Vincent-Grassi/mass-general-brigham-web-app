import { useEffect, useRef } from 'react';
import leaflet from 'leaflet';
import { Graph } from '../../../backend/src/features/pathfinding.ts';
import { PathfindingNode, premade_nodes } from '../../../backend/src/features/pathfindingNode.ts';
import 'leaflet/dist/leaflet.css';
import floor from './../../public/partriotplace-20-1-22-3.png';
interface MapProps {
    parkingID: number;
    departmentID: number;
}

const floor_one_nodes = [
    { id: 1, connected: [], coords: [42.09287932585067, -71.26548708629825] },
    { id: 2, connected: [], coords: [42.092802797066255, -71.26553479318852] },
    { id: 3, connected: [], coords: [42.092446616579025, -71.26632648442099] },
    { id: 4, connected: [], coords: [42.09257001948173, -71.26661106790493] },
    { id: 5, connected: [], coords: [42.09265991767667, -71.26673843626864] },
    { id: 6, connected: [], coords: [42.09252290737345, -71.26685438533174] },
    { id: 7, connected: [], coords: [42.09250696911861, -71.26681962632223] },
    { id: 8, connected: [], coords: [42.09249106956309, -71.26683767699559] },
    { id: 9, connected: [], coords: [42.09239551481255, -71.2669572411527] },
    { id: 10, connected: [], coords: [42.09246019973989, -71.26703773885625] },
];

const floor_one_graph = new Graph(floor_one_nodes.length + 1);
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

export default function Map1({ parkingID, departmentID }: MapProps) {
    const mapRef = useRef<HTMLDivElement | null>(null);

    populate_floor_one_graph();

    useEffect(() => {
        if (mapRef.current) {
            const map = leaflet.map(mapRef.current).setView([42.09272, -71.26613], 19);

            const imageUrl = floor;
            const latLngBounds: [number, number][] = [
                [42.09396963349228, -71.26767853445804], // NW (top-left)
                [42.09151655785644, -71.26522545882219], // SE (bottom-right)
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
            // leaflet
            //     .tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            //         maxZoom: 25,
            //         attribution:
            //             "&copy; <a href='http://www.openstreetmap.org/copyright'>OpenStreetMap</a>",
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
                // if (node.getID() == parkingID) {
                //     set_starting_node(node, map);
                // }
                // if (node.getID() == departmentID) {
                //     set_ending_node(node, map);
                // }
                // .on('click', () => {
                //         if (
                //             !(starting_node.getID() >= 0) ||
                //             starting_node.getID() == node.getID()
                //         ) {
                //             set_starting_node(node, map);
                //         } else {
                //             set_ending_node(node, map);
                //         }
                //     });
            });
            //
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
            // draw_path(
            //     map,
            //     floor_one_graph.find_node_by_id(parkingID),
            //     floor_one_graph.find_node_by_id(departmentID)
            // );
            // Cleanup on unmount
            return () => {
                map.remove();
            };
        }
    }, [parkingID, departmentID]);

    return <div id="map" ref={mapRef} style={{ height: '100vh', width: '100%' }}></div>;
}
