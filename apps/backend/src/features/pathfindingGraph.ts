import { PathfindingNode, premade_nodes } from './pathfindingNode';
import { PathfindingEdge } from './pathfindingEdge';

export class Graph {
    private readonly m_edges: PathfindingEdge[];
    private readonly m_nodes: Map<string, PathfindingNode>;

    constructor() {
        this.m_edges = [];
        this.m_nodes = new Map<string, PathfindingNode>();
    }

    /**
     * Returns a list of the graph's PathfindingNodes
     */
    public getNodes(): Map<string, PathfindingNode> {
        return this.m_nodes;
    }

    public getEdges(): PathfindingEdge[] {
        return this.m_edges;
    }

    private get_edge_between_if_exists(
        node_a: PathfindingNode,
        node_b: PathfindingNode
    ): PathfindingEdge | null {
        const matching_edges: PathfindingEdge[] = this.getEdges().filter((edge) => {
            return (
                edge.getNodeA().getID() === node_a.getID() &&
                edge.getNodeB().getID() === node_b.getID()
            );
        });
        if (matching_edges.length > 0) {
            return matching_edges[0];
        }
        return null;
    }

    /**
     * Returns the PathfindingNode with the given ID if it is contained in the graph.
     * Otherwise, returns a PathfindingNode with ID, Latitude, and Longitude -1.
     * @param id The ID to search for
     */
    public find_node_by_id(id: string) {
        const result = this.m_nodes.get(id);
        return result ? result : premade_nodes.not_found;
    }

    public add_edge(node_a_id: string, node_b_id: string): boolean {
        const node_a: PathfindingNode | undefined = this.m_nodes.get(node_a_id);
        const node_b: PathfindingNode | undefined = this.m_nodes.get(node_b_id);
        if (node_a && node_b) {
            this.m_edges.push(new PathfindingEdge(node_a, node_b));
            return true;
        }
        return false;
    }

    public add_node(new_node: PathfindingNode) {
        this.m_nodes.set(new_node.getID(), new_node);
    }

    private dijkstra(start_node_id: string, end_node_id: string) {
        const end_node: PathfindingNode = this.find_node_by_id(end_node_id);

        const distances: Map<string, number> = new Map();
        const visited: Map<string, boolean> = new Map();
        const predecessors: Map<string, string> = new Map();
        for (const [id, _node] of this.getNodes()) {
            distances.set(id, Number.MAX_VALUE);
            visited.set(id, false);
            predecessors.set(id, premade_nodes.not_found.getID());
        }

        distances.set(start_node_id, 0);

        for (let _: number = 0; _ < this.getNodes().size; _++) {
            let min_distance: number = Number.MAX_VALUE;
            let node_a: PathfindingNode = premade_nodes.not_found;

            for (const [id, neighbor_node] of this.getNodes()) {
                if (!visited.get(id) && distances.get(id)! < min_distance) {
                    min_distance = distances.get(id)!;
                    node_a = neighbor_node;
                }
            }

            if (node_a === premade_nodes.not_found || node_a === end_node) {
                break;
            }

            visited.set(node_a.getID(), true);

            for (const [_id, node_b] of this.getNodes()) {
                const edge_a_b = this.get_edge_between_if_exists(node_a, node_b);
                if (edge_a_b && !visited.get(node_b.getID())) {
                    const alt: number = distances.get(node_a.getID())! + edge_a_b.getLength();
                    if (alt < distances.get(node_b.getID())!) {
                        distances.set(node_b.getID(), alt);
                        predecessors.set(node_b.getID(), node_a.getID());
                    }
                }
            }
        }

        return this.get_path(predecessors, start_node_id, end_node_id);
    }

    /**
     * Uses Dijkstra's Algorithm to determine the shortest path between the start and end nodes.
     * @param start_node_id The ID of the starting node
     * @param end_node_id The ID of the ending node
     * @return A two-dimensional array of coordinates, representing the location of each node along the path from start to end.
     */
    public find_path(start_node_id: string, end_node_id: string) {
        const path_nodes = this.dijkstra(start_node_id, end_node_id);
        const path_positions: number[][] = [];
        for (let i = 0; i < path_nodes.length; i++) {
            path_positions.push([path_nodes[i].getLatitude(), path_nodes[i].getLongitude()]);
        }
        return path_positions.toReversed();
    }

    private get_path(
        predecessors: Map<string, string>,
        start_node_id: string,
        end_node_id: string
    ) {
        const path: PathfindingNode[] = [];
        let current: string = end_node_id;
        while (current) {
            path.push(this.m_nodes.get(current)!);
            current = predecessors.get(current)!;
            if (current === start_node_id) {
                path.push(this.m_nodes.get(start_node_id)!);
                break;
            }
        }

        return path;
    }
}
