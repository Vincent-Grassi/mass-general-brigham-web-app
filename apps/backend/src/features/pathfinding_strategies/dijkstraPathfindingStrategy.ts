import { IPathfindingStrategy } from '../IPathfindingStrategy.ts';
import { PathfindingNode, premade_nodes } from 'common/src/pathfindingNode.ts';
import { PathfindingEdge } from '../pathfindingEdge.ts';

export class DijkstraPathfindingStrategy implements IPathfindingStrategy {
    public generate_path(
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

        for (let _: number = 0; _ < nodes.size; _++) {
            let min_distance: number = Number.MAX_VALUE;
            let node_a: PathfindingNode = premade_nodes.not_found;

            nodes.forEach((neighbor_node, id) => {
                if (!visited.get(id) && distances.get(id)! < min_distance) {
                    min_distance = distances.get(id)!;
                    node_a = neighbor_node;
                }
            });

            if (node_a === premade_nodes.not_found || node_a === end_node) {
                break;
            }

            visited.set(node_a.getID(), true);

            nodes.forEach((node_b, _id) => {
                let edge_a_b: PathfindingEdge | undefined = undefined;
                for (const edge of edges) {
                    if (edge.getNodeA() === node_a) {
                        if (edge.getNodeB() === node_b) {
                            edge_a_b = edge;
                            break;
                        }
                    }
                }
                if (edge_a_b && !visited.get(node_b.getID())) {
                    const alt: number = distances.get(node_a.getID())! + edge_a_b.getLength();
                    if (alt < distances.get(node_b.getID())!) {
                        distances.set(node_b.getID(), alt);
                        predecessors.set(node_b.getID(), node_a.getID());
                    }
                }
            });
        }

        const path: PathfindingNode[] = [];
        let current: string = end_node_id;
        while (current) {
            path.push(nodes.get(current)!);
            current = predecessors.get(current)!;
            if (current === start_node_id) {
                path.push(nodes.get(start_node_id)!);
                break;
            }
        }

        return path.reverse();
    }
}
