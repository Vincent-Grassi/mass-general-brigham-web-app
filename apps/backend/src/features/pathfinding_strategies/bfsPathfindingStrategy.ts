import { IPathfindingStrategy } from '../IPathfindingStrategy.ts';
import { PathfindingNode, premade_nodes } from '../pathfindingNode.ts';
import { PathfindingEdge } from '../pathfindingEdge.ts';

export class bfsPathfindingStrategy implements IPathfindingStrategy {
    generate_path(
        start_node_id: string,
        end_node_id: string,
        nodes: Map<string, PathfindingNode>,
        edges: PathfindingEdge[]
    ): PathfindingNode[] {
        const end_node: PathfindingNode = nodes.get(end_node_id)!;

        const distances: Map<string, number> = new Map();
        const visited: Map<string, boolean> = new Map();
        const predecessors: Map<string, string> = new Map();
        nodes.forEach((_node, id) => {
            distances.set(id, Number.MAX_VALUE);
            visited.set(id, false);
            predecessors.set(id, premade_nodes.not_found.getID());
        });

        distances.set(start_node_id, 0);
        //throw new Error('Method not implemented.');
    }
}
