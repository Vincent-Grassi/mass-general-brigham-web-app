import { PathfindingNode, premade_nodes } from './pathfindingNode';
import not_found = premade_nodes.not_found;

export class Graph {
    private m_adj_matrix: number[][];
    private m_size: number;
    private m_nodes: PathfindingNode[] = [];

    /**
     * Creates a graph with the specified size.
     * Size cannot be altered later, and a new graph must be created instead.
     * @param size The size of the graph
     */
    constructor(size: number) {
        this.m_size = size;
        this.m_adj_matrix = [];
        for (let u = 0; u < this.m_size; u++) {
            const next_row = [];
            for (let v = 0; v < this.m_size; v++) {
                next_row.push(-1);
            }
            this.m_adj_matrix.push(next_row);
        }
        for (let i = 0; i < size; i++) {
            this.m_nodes.push(new PathfindingNode(i, 0, 0));
        }
    }

    /**
     * Returns a list of the graph's PathfindingNodes
     */
    public getNodes(): PathfindingNode[] {
        return this.m_nodes;
    }

    /**
     * Returns the size of the graph
     */
    public getSize(): number {
        return this.m_size;
    }

    /**
     * Returns a list of the given node's neighbors
     * @param node The PathfindingNode to find the neighbors of
     */
    public get_neighbors(node: PathfindingNode) {
        const node_a_id = node.getID();
        const neighbors: PathfindingNode[] = [];
        for (let node_b_id: number = 0; node_b_id < this.getSize(); node_b_id++) {
            if (this.m_adj_matrix[node_a_id][node_b_id] > 0) {
                neighbors.push(this.find_node_by_id(node_b_id));
            }
        }
        return neighbors;
    }

    /**
     * Returns the PathfindingNode with the given ID if it is contained in the graph.
     * Otherwise, returns a PathfindingNode with ID, Latitude, and Longitude -1.
     * @param id The ID to search for
     */
    public find_node_by_id(id: number) {
        if (id < this.getSize()) {
            return this.m_nodes[id];
        }
        console.log(`Could not find node with ID ${id}`);
        return premade_nodes.not_found;
    }

    /**
     * Returns the squared distance between two nodes.
     * Made this way because the square root function is computationally expensive.
     * Exaggerates small differences in distance, but does not change which path is shortest.
     * @param node_a
     * @param node_b
     * @private
     */
    private squared_distance_between_nodes(node_a: PathfindingNode, node_b: PathfindingNode) {
        const latitude_difference = Math.abs(node_a.getLatitude() ** 2 - node_b.getLatitude() ** 2);
        const longitude_difference = Math.abs(
            node_a.getLongitude() ** 2 - node_b.getLongitude() ** 2
        );
        return latitude_difference + longitude_difference;
    }

    /**
     * Adds an edge to the graph between Node A and Node B.
     * Distance is calculated automatically.
     * All edges are assumed to be bidirectional.
     * @param node_a_id The ID of the starting node
     * @param node_b_id The ID of the ending node
     */
    public add_edge(node_a_id: number, node_b_id: number) {
        const node_a = this.find_node_by_id(node_a_id);
        const node_b = this.find_node_by_id(node_b_id);
        if (node_a.getID() >= 0 && node_b.getID() >= 0) {
            const squared_distance = this.squared_distance_between_nodes(node_a, node_b);
            this.m_adj_matrix[node_a_id][node_b_id] = squared_distance;
            this.m_adj_matrix[node_b_id][node_a_id] = squared_distance;
        }
    }

    /**
     * Adds a node to the graph.
     * @param id The ID of the new node
     * @param latitude The Latitude of the new node
     * @param longitude The Longitude of the new node
     */
    public add_node(id: number, latitude: number, longitude: number) {
        if (id < this.m_size) {
            const new_node = new PathfindingNode(id, latitude, longitude);
            this.m_nodes[id] = new_node;
            return new_node;
        }
        return premade_nodes.not_found;
    }

    private dijkstra(start_node_id: number, end_node_id: number) {
        const start_node = this.find_node_by_id(start_node_id);
        const end_node = this.find_node_by_id(end_node_id);

        if (start_node.getID() >= 0 && end_node.getID() >= 0) {
            const start_vertex_id: number = start_node.getID();
            const end_vertex_id: number = end_node.getID();
            let distances: number[] = [];
            for (let i = 0; i < this.m_size; i++) {
                distances.push(Number.MAX_VALUE);
            }

            let predecessors: PathfindingNode[] = [];
            for (let i = 0; i < this.m_size; i++) {
                predecessors.push(new PathfindingNode(-1, -1, -1));
            }

            distances[start_vertex_id] = 0;
            let visited: boolean[] = [];
            for (let i = 0; i < this.m_size; i++) {
                visited.push(false);
            }

            for (let i = 0; i < this.m_size; i++) {
                let min_distance: number = Number.MAX_VALUE;
                let visited_node_id = null;
                for (let i = 0; i < this.m_size; i++) {
                    if (!visited[i] && distances[i] < min_distance) {
                        min_distance = distances[i];
                        visited_node_id = i;
                    }
                }
                if (visited_node_id === null || visited_node_id == end_vertex_id) {
                    break;
                }

                visited[visited_node_id] = true;

                for (let v = 0; v < this.m_size; v++) {
                    if (this.m_adj_matrix[visited_node_id][v] >= 0 && !visited[v]) {
                        let alt =
                            distances[visited_node_id] + this.m_adj_matrix[visited_node_id][v];
                        if (alt < distances[v]) {
                            distances[v] = alt;
                            predecessors[v] = this.find_node_by_id(visited_node_id);
                        }
                    }
                }
            }

            return this.get_path(predecessors, start_node_id, end_node_id);
        }
        return [not_found];
    }

    private get_path(predecessors: PathfindingNode[], start_node_id: number, end_node_id: number) {
        const node_a = this.find_node_by_id(start_node_id);
        const node_b = this.find_node_by_id(end_node_id);

        let path: PathfindingNode[] = [];
        let current: PathfindingNode = node_b;
        while (current.getID() >= 0) {
            path = [current, ...path];
            current = predecessors[current.getID()];
            if (current.getID() === start_node_id) {
                return [node_a, ...path];
            }
        }

        return [];
    }

    /**
     * Uses Dijkstra's Algorithm to determine the shortest path between the start and end nodes.
     * @param start_node_id The ID of the starting node
     * @param end_node_id The ID of the ending node
     * @return A two-dimensional array of coordinates, representing the location of each node along the path from start to end.
     */
    public find_path(start_node_id: number, end_node_id: number) {
        const path_nodes = this.dijkstra(start_node_id, end_node_id);
        const path_positions: number[][] = [];
        for (let i = 0; i < path_nodes.length; i++) {
            path_positions.push([path_nodes[i].getLatitude(), path_nodes[i].getLongitude()]);
        }
        return path_positions;
    }
}
