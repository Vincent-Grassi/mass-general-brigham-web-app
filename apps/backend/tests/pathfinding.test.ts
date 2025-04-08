import { expect, test, describe } from 'vitest';
import { Graph } from '../src/features/pathfinding.ts';
import { PathfindingNode } from '../src/features/pathfindingNode.ts';

describe('Small Graph Pathfinding', () => {
    function get_position(node: PathfindingNode) {
        return [node.getLatitude(), node.getLongitude()];
    }

    const size: number = 6;
    const testGraph = new Graph(size);

    /*****************************************************/
    testGraph.add_node(0, 10, 10);
    testGraph.add_node(1, 260, 10);
    testGraph.add_node(2, 130, 210);
    testGraph.add_node(3, 385, 320);
    testGraph.add_node(4, 140, 460);
    testGraph.add_node(5, 250, 320);
    /*****************************************************/
    testGraph.add_edge(0, 2);
    testGraph.add_edge(1, 2);
    testGraph.add_edge(1, 5);
    testGraph.add_edge(2, 3);
    testGraph.add_edge(2, 4);
    testGraph.add_edge(3, 4);
    testGraph.add_edge(4, 5);
    /****************************************************/

    test('Path from 0 to 3', () => {
        const node_0 = testGraph.find_node_by_id(0);
        const node_2 = testGraph.find_node_by_id(2);
        const node_3 = testGraph.find_node_by_id(3);

        const expected_nodes = [node_0, node_2, node_3];
        const expected_answer = expected_nodes.map(get_position);

        expect(testGraph.find_path(0, 3)).toStrictEqual(expected_answer);
    });

    test('Path from 1 to 4', () => {
        const node_1 = testGraph.find_node_by_id(1);
        const node_5 = testGraph.find_node_by_id(5);
        const node_4 = testGraph.find_node_by_id(4);

        const expected_nodes = [node_1, node_5, node_4];
        const expected_answer = expected_nodes.map(get_position);

        expect(testGraph.find_path(1, 4)).toStrictEqual(expected_answer);
    });
});
