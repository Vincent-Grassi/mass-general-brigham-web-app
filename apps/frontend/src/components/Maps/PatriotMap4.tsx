import MapContainer from './MapContainer';
import Patriot4 from '../../../public/partriotplace-20-1-22-3.png';
import { fetchPatriotPath } from '@/components/backend/pathfinding.ts';
import { fetchPatriotEdges, fetchPatriotNodes4 } from '@/components/backend/graph.ts';

export default function PatriotMap4({
    parkingID,
    departmentID,
}: {
    parkingID: number;
    departmentID: number;
    type: string;
}) {
    return (
        <MapContainer
            overlayImage={Patriot4 as string}
            bounds={[
                [42.09396963349228, -71.26767853445804],
                [42.09151655785644, -71.26522545882219],
            ]}
            center={[42.09272, -71.26613]}
            fetchNodes={fetchPatriotNodes4}
            fetchEdges={fetchPatriotEdges}
            fetchPath={fetchPatriotPath}
            pathParams={[parkingID.toString(), departmentID.toString()]}
        />
    );
}

// import { useEffect, useRef } from 'react';
// import leaflet from 'leaflet';
// import 'leaflet/dist/leaflet.css';
// import floor from './../../../public/Partiot-20-1-22-3.png';
// import { fetchPatriotPath } from '@/components/backend/pathfinding.ts';
// import { fetchPatriotEdges, fetchPatriotNodes4 } from '@/components/backend/graph.ts';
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
//     console.log('drawing path');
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
// export default function Map3({ parkingID, departmentID }: MapProps) {
//     const mapRef = useRef<HTMLDivElement | null>(null);
//
//     useEffect(() => {
//         if (mapRef.current) {
//             const map3 = leaflet.map(mapRef.current).setView([42.09272, -71.26613], 19);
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
//                 .addTo(map3);
//
//             // For finding point
//             map3.on('click', function (e) {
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
//                 .addTo(map3);
//
//             async function getNodes() {
//                 return await fetchPatriotNodes4();
//             }
//             getNodes().then((result) => {
//                 console.log('result', result);
//                 draw_nodes(map3, result);
//                 async function getEdges() {
//                     return await fetchPatriotEdges();
//                 }
//                 getEdges().then((result1) => {
//                     console.log('result1', result1);
//                     draw_edges(map3, result1, result);
//                 });
//             });
//
//             async function getData() {
//                 return await fetchPatriotPath([parkingID.toString(), departmentID.toString()]);
//             }
//             getData().then((result) => {
//                 console.log('result', result);
//                 draw_path(map3, result.path);
//             });
//
//             return () => {
//                 map3.remove();
//             };
//         }
//     }, [parkingID, departmentID]);
//
//     return <div id="map" ref={mapRef} style={{ height: '100vh', width: '100%' }}></div>;
// }
