import { IPathfindingStrategy } from '../IPathfindingStrategy.ts';
import { PathfindingNode, premade_nodes } from '../pathfindingNode.ts';
import { PathfindingEdge } from '../pathfindingEdge.ts';

export class dfsPathfindingStrategy implements IPathfindingStrategy {
    generate_path(
        start_node_id: string,
        end_node_id: string,
        nodes: Map<string, PathfindingNode>,
        edges: PathfindingEdge[]
    ): PathfindingNode[] {
        throw new Error('Method not implemented.');
    }
}