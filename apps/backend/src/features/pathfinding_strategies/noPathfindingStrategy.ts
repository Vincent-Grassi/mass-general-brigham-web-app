import { IPathfindingStrategy } from '../IPathfindingStrategy.ts';
import { PathfindingNode } from 'common/src/pathfindingNode.ts';
import { PathfindingEdge } from '../pathfindingEdge.ts';

export class NoPathfindingStrategy implements IPathfindingStrategy {
    public generate_path(
        start_node_id: string,
        end_node_id: string,
        nodes: Map<string, PathfindingNode>,
        edges: PathfindingEdge[]
    ): PathfindingNode[] {
        return [];
    }
}
