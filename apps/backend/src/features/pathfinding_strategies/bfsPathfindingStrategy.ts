import { IPathfindingStrategy } from '../IPathfindingStrategy.ts';
import { PathfindingNode, premade_nodes } from 'common/src/pathfindingNode.ts';
import { PathfindingEdge } from '../pathfindingEdge.ts';

export class bfsPathfindingStrategy implements IPathfindingStrategy {
    generate_path(
        start_node_id: string,
        end_node_id: string,
        nodes: Map<string, PathfindingNode>,
        edges: PathfindingEdge[]
    ): PathfindingNode[] {
        const end_node: PathfindingNode = nodes.get(end_node_id)!;
        const start_node: PathfindingNode = nodes.get(start_node_id)!;
        const visited: Map<string, boolean> = new Map();
        const predecessors: Map<string, string> = new Map();
        const queue: PathfindingNode[] = [start_node];

        if (start_node_id === end_node_id) {
            return [start_node];
        }

        visited.set(start_node_id, true);
        predecessors.set(start_node_id, premade_nodes.not_found.getID());
        while (queue.length > 0) {
            const current_node = queue.shift()!;
            const current_node_id = current_node.getID();

            if (end_node_id === current_node_id) {
                break;
            }

            for (const edge of edges) {
                let neighbor: PathfindingNode | undefined = undefined;
                let neighbor_id: string | undefined = undefined;

                if (edge.getNodeA() === current_node) {
                    neighbor = edge.getNodeB();
                    neighbor_id = neighbor.getID();
                } else if (edge.getNodeB() === current_node) {
                    neighbor = edge.getNodeA();
                    neighbor_id = neighbor.getID();
                }

                if (neighbor && neighbor_id && !visited.get(neighbor_id)) {
                    visited.set(neighbor_id, true);
                    predecessors.set(neighbor_id, current_node_id);
                    queue.push(neighbor);
                }
            }
        }
        const path: PathfindingNode[] = [];
        let current_id: string | undefined = end_node_id;
        while (current_id && current_id !== premade_nodes.not_found.getID()) {
            const node = nodes.get(current_id);
            if (node) {
                path.unshift(node);
                current_id = predecessors.get(current_id);
            } else {
                break;
            }
        }

        return path;
    }
}
