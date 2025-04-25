import { PathfindingNode, premade_nodes } from './pathfindingNode';
import { PathfindingEdge } from './pathfindingEdge';
import { IPathfindingStrategy } from './IPathfindingStrategy.ts';
import { NoPathfindingStrategy } from './pathfinding_strategies/noPathfindingStrategy.ts';
import { DijkstraPathfindingStrategy } from './pathfinding_strategies/dijkstraPathfindingStrategy.ts';
import { bfsPathfindingStrategy } from './pathfinding_strategies/bfsPathfindingStrategy.ts';
import { dfsPathfindingStrategy } from './pathfinding_strategies/dfsPathfindingStrategy.ts';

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
     *
     * @return List of the Graph's PathfindingNodes
     */
    public getNodes(): Map<string, PathfindingNode> {
        return this.m_nodes;
    }

    /**
     * Returns a list of the Graph's PathfindingEdges
     *
     * @return List of the Graph's PathfindingEdges
     */
    public getEdges(): PathfindingEdge[] {
        return this.m_edges;
    }

    /**
     * Returns the PathfindingNode with the given ID if it is contained in the graph.
     * Otherwise, returns a PathfindingNode with ID, Latitude, and Longitude -1.
     * @param id The ID to search for
     * @return The node if successful, otherwise returns the not_found node
     */
    public find_node_by_id(id: string) {
        const result = this.m_nodes.get(id);
        return result ? result : premade_nodes.not_found;
    }

    /**
     * Adds an edge to the graph
     * @param node_a_id The ID of the start node of the edge
     * @param node_b_id The ID of the end node of the edge
     * @param bidirectional Optional; If true, also adds the reverse edge.
     */
    public add_edge(node_a_id: string, node_b_id: string, bidirectional?: boolean): boolean {
        const node_a: PathfindingNode | undefined = this.m_nodes.get(node_a_id);
        const node_b: PathfindingNode | undefined = this.m_nodes.get(node_b_id);
        if (node_a && node_b) {
            this.m_edges.push(new PathfindingEdge(node_a, node_b));
            if (bidirectional === true) {
                this.m_edges.push(new PathfindingEdge(node_b, node_a));
            }
            return true;
        }
        return false;
    }

    /**
     * Adds a node to the graph
     * @param new_node The node to be added
     */
    public add_node(new_node: PathfindingNode) {
        this.m_nodes.set(new_node.getID(), new_node);
    }

    /**
     * Adds a node to the graph
     * @param new_node_id The ID of the node to be created
     * @param new_node_latitude The latitude of the node to be created
     * @param new_node_longitude The longitude of the node to be created
     * @param new_node_floor The floor of the node to be created
     * @param new_node_building Optional; the building the node to be created is in
     * @param new_node_is_outside Optional; whether the node to be created is outside
     * @param new_node_type Optional; the type of the node to be created
     */
    public create_and_add_node(
        new_node_id: string,
        new_node_latitude: number,
        new_node_longitude: number,
        new_node_floor: number,
        new_node_building?: string,
        new_node_is_outside?: boolean,
        new_node_type?: string
    ) {
        this.m_nodes.set(
            new_node_id,
            new PathfindingNode(
                new_node_id,
                new_node_latitude,
                new_node_longitude,
                new_node_floor,
                new_node_building ? new_node_building : undefined,
                new_node_is_outside ? new_node_is_outside : undefined,
                new_node_type ? new_node_type : undefined
            )
        );
    }

    /**
     * Uses the current pathfinding strategy to determine the path between the start and end nodes.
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

    /**
     * Sets the graph's pathfinding strategy
     * @param new_strategy Either the name of the strategy or the IPathfindingStrategy object itself
     */
    public setPathfindingStrategy(new_strategy: string | IPathfindingStrategy): void {
        if (typeof new_strategy == 'string') {
            switch (new_strategy) {
                case 'none':
                    this.m_i_pathfinding_strategy = new NoPathfindingStrategy();
                    break;
                case 'Dijkstra':
                    this.m_i_pathfinding_strategy = new DijkstraPathfindingStrategy();
                    break;
                case 'BFS':
                    this.m_i_pathfinding_strategy = new bfsPathfindingStrategy();
                    break;
                case 'DFS':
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
