import { IPathfindingStrategy } from '../IPathfindingStrategy.ts';
import { PathfindingNode } from 'common/src/pathfindingNode.ts';
import { PathfindingEdge } from '../pathfindingEdge.ts';

export class dfsPathfindingStrategy implements IPathfindingStrategy {
    generate_path(
        start_node_id: string,
        end_node_id: string,
        nodes: Map<string, PathfindingNode>,
        edges: PathfindingEdge[]
    ): PathfindingNode[] {
        //store the nodes that have already been visited
        const visited: Map<string, boolean> = new Map();

        //store the predecessor to each node in the depth paths
        const predecessors: Map<string, string> = new Map();

        //store the adjacent nodes to for node in the graph
        const adjacents = new Map<string, PathfindingNode[]>();

        nodes.forEach((_node, id) => {
            adjacents.set(id, []);
        });

        //fill all the adjacent nodes using the edges
        for (const edge of edges) {
            const node_a = edge.getNodeA().getID();
            const node_b = edge.getNodeB().getID();

            adjacents.get(node_a)!.push(nodes.get(node_b)!);
            adjacents.get(node_b)!.push(nodes.get(node_a)!);
        }

        //boolean for knowing if the end node has been reached
        let end_found = false;

        //im going to use a recursive function I apologize if this is not similar to how you did the Dijkstra Algo !

        /**
         * recursively searches down through a graph starting with the currentNode
         * search is **depth-first**, meaning that each adjacent node is searched through with a call to this function
         * until the end node is found
         * @param currentNode
         */
        const dfs_recursive = (currentNode: string) => {
            if (end_found) return;

            visited.set(currentNode, true);
            if (currentNode === end_node_id) {
                end_found = true;
                return;
            }
            for (const adjacentNode of adjacents.get(currentNode)!) {
                const nodeID: string = adjacentNode.getID();
                if (!visited.get(nodeID)) {
                    predecessors.set(nodeID, currentNode);
                    dfs_recursive(nodeID);
                }
            }
        };

        //call to helper dfs function made above with the starting node in the graph
        dfs_recursive(start_node_id);

        const path: PathfindingNode[] = [];
        //path from the end node to the starting node via the predecessors is built, reversed and returned.
        if (end_found) {
            let currentNode: string | undefined = end_node_id;

            while (currentNode && currentNode !== start_node_id) {
                path.push(nodes.get(currentNode)!);
                currentNode = predecessors.get(currentNode);
            }

            path.push(nodes.get(start_node_id)!);
        }
        return path.reverse();
    }
}
