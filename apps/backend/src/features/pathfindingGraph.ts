import { PathfindingNode, premade_nodes } from './pathfindingNode';
import { PathfindingEdge } from './pathfindingEdge';
import { IPathfindingStrategy } from './IPathfindingStrategy.ts';
import { NoPathfindingStrategy } from './pathfinding_strategies/noPathfindingStrategy.ts';
import { DijkstraPathfindingStrategy } from './pathfinding_strategies/dijkstraPathfindingStrategy.ts';
import { bfsPathfindingStrategy } from './pathfinding_strategies/bfsPathfindingStrategy.ts';
import { dfsPathfindingStrategy } from './pathfinding_strategies/dfsPathfinding Strategy.ts';

export class Graph {
    private readonly m_edges: PathfindingEdge[];
    private readonly m_nodes: Map<string, PathfindingNode>;
    private m_i_pathfinding_strategy: IPathfindingStrategy;

    constructor() {
        this.m_edges = [];
        this.m_nodes = new Map<string, PathfindingNode>();
        this.m_i_pathfinding_strategy = new NoPathfindingStrategy();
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

    /**
     * Uses Dijkstra's Algorithm to determine the shortest path between the start and end nodes.
     * @param start_node_id The ID of the starting node
     * @param end_node_id The ID of the ending node
     * @return A two-dimensional array of coordinates, representing the location of each node along the path from start to end.
     */
    public find_path(start_node_id: string, end_node_id: string) {
        const path_nodes = this.m_i_pathfinding_strategy.generate_path(
            start_node_id,
            end_node_id,
            this.m_nodes,
            this.m_edges
        );
        const path_positions: number[][] = [];
        for (let i = 0; i < path_nodes.length; i++) {
            path_positions.push([path_nodes[i].getLatitude(), path_nodes[i].getLongitude()]);
        }
        return path_positions;
    }

    public setPathfindingStrategy(
        new_strategy: 'dijkstra' | 'bfs' | 'dfs' | 'none' | IPathfindingStrategy
    ): void {
        if (typeof new_strategy == 'string') {
            switch (new_strategy) {
                case 'none':
                    this.m_i_pathfinding_strategy = new NoPathfindingStrategy();
                    break;
                case 'dijkstra':
                    this.m_i_pathfinding_strategy = new DijkstraPathfindingStrategy();
                    break;
                case 'bfs':
                    this.m_i_pathfinding_strategy = new bfsPathfindingStrategy();
                    break;
                case 'dfs':
                    this.m_i_pathfinding_strategy = new dfsPathfindingStrategy();
                    break;
                default:
                    this.m_i_pathfinding_strategy = new NoPathfindingStrategy();
                    console.log(`${new_strategy} is not a valid PathfindingStrategy.`);
            }
        } else if (typeof new_strategy == 'object') {
            this.m_i_pathfinding_strategy = new_strategy;
        }
    }
}
