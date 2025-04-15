import { useEffect, useRef } from 'react';
import leaflet from 'leaflet';
import { Graph } from '../../../backend/src/features/pathfindingGraph';
import { PathfindingNode } from '../../../backend/src/features/pathfindingNode.ts';
import 'leaflet/dist/leaflet.css';
import floor from './../../public/partriotplace-20-1-22-3.png';
interface MapProps {
    parkingID: number;
    departmentID: number;
}

const floor_one_nodes = [
    { id: 1, connected: [2], coords: [42.09287932585067, -71.26548708629825] },
    { id: 2, connected: [1, 3], coords: [42.092802797066255, -71.26553479318852] },
    { id: 3, connected: [2, 4], coords: [42.092446616579025, -71.26632648442099] },
    { id: 4, connected: [3, 5], coords: [42.09257001948173, -71.26661106790493] },
    { id: 5, connected: [4, 6], coords: [42.09265991767667, -71.26673843626864] },
    { id: 6, connected: [5, 7, 9], coords: [42.09252290737345, -71.26685438533174] },
    { id: 7, connected: [6, 8], coords: [42.09250696911861, -71.26681962632223] },
    { id: 8, connected: [7], coords: [42.09249106956309, -71.26683767699559] },
    { id: 9, connected: [6, 10], coords: [42.09239551481255, -71.2669572411527] },
    { id: 10, connected: [9], coords: [42.09246019973989, -71.26703773885625] },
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
function draw_path(map: leaflet.Map, mustStopNodes: PathfindingNode[]) {
    const path: string[] = [];
    for (let i = 0; i < mustStopNodes.length - 1; i++) {
        const start = mustStopNodes[i].getID();
        const end = mustStopNodes[i + 1].getID();
        const section = floor_one_graph.find_path(start, end);
        path.push(...section);
    }

    const points_list: leaflet.LatLng[] = [];
    for (let i = 0; i < path.length; i++) {
        points_list.push(leaflet.latLng(path[i][0], path[i][1]));
    }
    previous_route.remove();
    previous_route = leaflet
        .polyline(points_list, { color: 'blue', fillColor: 'blue', weight: 6 })
        .addTo(map);
}

const fetchChestnutNodes = async () => {
    try {
        const response = await axios.get('/chestnut1nodes');
        console.log('Fetched nodes:', response.data);
    } catch (error) {
        console.error('Error fetching nodes:', error);
    }
};

export default function Map3({ mustStopNodes }: { mustStopNodes: string[] }) {
    console.log('Map Input', mustStopNodes);
    const mapRef = useRef<HTMLDivElement | null>(null);
    populate_floor_one_graph();

    useEffect(() => {
        if (mapRef.current) {
            const map3 = leaflet.map(mapRef.current).setView([42.09272, -71.26613], 19);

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
                .addTo(map3);

            // For finding point
            map3.on('click', function (e) {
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
                .addTo(map3);

            floor_one_graph.getNodes().forEach((node) => {
                const circle = leaflet
                    .circle(leaflet.latLng([node.getLatitude(), node.getLongitude()]), {
                        color: 'red',
                        fillColor: '#f03',
                        fillOpacity: 0.5,
                        radius: 1,
                    })
                    .addTo(map3);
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
                    .addTo(map3);
            });
            // const nodes: PathfindingNode[] = [];
            // mustStopNodes.forEach((node_id) => {
            //     nodes.push(floor_one_graph.find_node_by_id(node_id));
            // });

            console.log('minA WAs here', mustStopNodes);
            const mustStopDuplicate = [...mustStopNodes];
            const nodes = mustStopDuplicate.forEach((id) => floor_one_graph.find_node_by_id(id));

            console.log('mustSTopafter', mustStopNodes);
            console.log('Nodes', nodes);
            draw_path(map3, [
                floor_one_graph.find_node_by_id('1'),
                floor_one_graph.find_node_by_id('5'),
            ]);

            // Cleanup on unmount

            return () => {
                map3.remove();
            };
        }
    }, [mustStopNodes]);

    return <div id="map" ref={mapRef} style={{ height: '100vh', width: '100%' }}></div>;
}
