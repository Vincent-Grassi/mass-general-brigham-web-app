import MapContainer from '/src/components/Maps/MapContainer.tsx';
import Chestnut from '../../../public/Chestnut.svg';
import { fetchChestnutNodes1, fetchChestnutEdges } from '@/components/backend/graph';
import { fetchChestnutPath } from '@/components/backend/pathfinding';

export default function ChestnutMap1({
    parkingID,
    departmentID,
}: {
    parkingID: number;
    departmentID: number;
    type: string;
}) {
    return (
        <MapContainer
            overlayImage={Chestnut as string}
            bounds={[
                [42.32791996342603, -71.15113540939724],
                [42.32490187550619, -71.14515578962148],
            ]}
            center={[42.32578125688653, -71.14968776471345]}
            fetchNodes={fetchChestnutNodes1}
            fetchEdges={fetchChestnutEdges}
            fetchPath={fetchChestnutPath}
            pathParams={['20', parkingID.toString(), '3', departmentID.toString()]}
        />
    );
}

// import { useEffect, useRef } from 'react';
// import leaflet from 'leaflet';
// import 'leaflet/dist/leaflet.css';
// import floor from './../../../public/Chestnut.svg';
// import { fetchChestnutPath } from '@/components/backend/pathfinding.ts';
// import { fetchChestnutEdges, fetchChestnutNodes1 } from '@/components/backend/graph.ts';
//
// interface MapProps {
//     parkingID: number;
//     departmentID: number;
// }
//
// interface Node {
//     id: string;
//     latitude: number;
//     longitude: number;
//     floor: number;
//     building: string;
//     is_outside: boolean;
//     node_type?: string;
// }
// interface Edge {
//     originID: string;
//     destinationID: string;
// }
//
// let previous_route = leaflet.polyline([leaflet.latLng(0, 0)]);
// function draw_path(map: leaflet.Map, path: leaflet.LatLng[]) {
//     const points_list: leaflet.LatLng[] = [];
//     for (let i = 0; i < path.length; i++) {
//         points_list.push(leaflet.latLng(path[i][0], path[i][1]));
//     }
//     previous_route.remove();
//     previous_route = leaflet
//         .polyline(points_list, { color: 'blue', fillColor: 'blue', weight: 6 })
//         .addTo(map);
// }
// function draw_nodes(map: leaflet.Map, nodes: Node[]) {
//     nodes.forEach((node) => {
//         const circle = leaflet
//             .circle(leaflet.latLng(node.latitude, node.longitude), {
//                 color: 'red',
//                 fillColor: '#f03',
//                 fillOpacity: 0.5,
//                 radius: 1,
//             })
//             .addTo(map);
//         circle.bindTooltip(node.id, { permanent: true, direction: 'top' }).openTooltip();
//     });
// }
//
// function draw_edges(map: leaflet.Map, edges: Edge[], nodes: Node[]) {
//     const nodeMap: Record<string, Node> = {}; //dictionary
//     nodes.forEach((node) => {
//         nodeMap[node.id] = node;
//     });
//     edges.forEach((edge) => {
//         const origin = nodeMap[edge.originID];
//         const destination = nodeMap[edge.destinationID];
//
//         if (origin && destination) {
//             const polyline = leaflet.polyline(
//                 [
//                     [origin.latitude, origin.longitude],
//                     [destination.latitude, destination.longitude],
//                 ],
//                 {
//                     color: 'red',
//                     weight: 2,
//                     opacity: 0.7,
//                 }
//             );
//             polyline.addTo(map);
//         }
//     });
// }
//
// export default function Map({ parkingID, departmentID }: MapProps) {
//     const mapRef = useRef<HTMLDivElement | null>(null);
//
//     useEffect(() => {
//         if (mapRef.current) {
//             const map = leaflet
//                 .map(mapRef.current)
//                 .setView([42.32578125688653, -71.14968776471345], 19);
//
//             const imageUrl = floor;
//             const latLngBounds: [number, number][] = [
//                 [42.32791996342603, -71.15113540939724],
//                 [42.32490187550619, -71.14515578962148],
//             ];
//             leaflet
//                 .imageOverlay(imageUrl, latLngBounds, {
//                     opacity: 1,
//                     interactive: true,
//                 })
//                 .addTo(map);
//
//             // For finding point
//             map.on('click', function (e) {
//                 const node: [number, number] = [e.latlng.lat, e.latlng.lng];
//                 console.log('Clicked location:', node);
//             });
//
//             // OPen Street Map Tile
//             leaflet
//                 .tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
//                     maxZoom: 25,
//                     attribution:
//                         "&copy; <a href='http://www.openstreetmap.org/copyright'>OpenStreetMap</a>",
//                 })
//                 .addTo(map);
//
//             async function getNodes() {
//                 return await fetchChestnutNodes1();
//             }
//             getNodes().then((result) => {
//                 console.log('result', result);
//                 draw_nodes(map, result);
//                 async function getEdges() {
//                     return await fetchChestnutEdges();
//                 }
//                 getEdges().then((result1) => {
//                     console.log('result1', result1);
//                     draw_edges(map, result1, result);
//                 });
//             });
//
//             async function getData() {
//                 return await fetchChestnutPath([
//                     '20',
//                     parkingID.toString(),
//                     '3',
//                     departmentID.toString(),
//                 ]);
//             }
//             getData().then((result) => {
//                 console.log('result', result);
//                 draw_path(map, result.path);
//             });
//
//             return () => {
//                 map.remove();
//             };
//         }
//     }, [parkingID, departmentID]);
//
//     return <div id="map" ref={mapRef} style={{ height: '100vh', width: '100%' }}></div>;
// }
