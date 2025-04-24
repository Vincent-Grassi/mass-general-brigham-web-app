import { describe, expect, test } from 'vitest';
import { Graph } from '../src/features/pathfindingGraph.ts';
import { PathfindingNode } from '../src/features/pathfindingNode.ts';

describe('Small Graph Pathfinding', () => {
    function get_position(node: PathfindingNode) {
        return [node.getLatitude(), node.getLongitude()];
    }

    const testGraph = new Graph();

    /*****************************************************/
    testGraph.add_node(new PathfindingNode('Node 0', 10, 10, 1));
    testGraph.add_node(new PathfindingNode('Node 1', 260, 10, 1));
    testGraph.add_node(new PathfindingNode('Node 2', 130, 210, 1));
    testGraph.add_node(new PathfindingNode('Node 3', 385, 320, 1));
    testGraph.add_node(new PathfindingNode('Node 4', 140, 460, 1));
    testGraph.add_node(new PathfindingNode('Node 5', 250, 320, 1));
    /*****************************************************/
    testGraph.add_edge('Node 0', 'Node 2');
    testGraph.add_edge('Node 1', 'Node 2');
    testGraph.add_edge('Node 1', 'Node 5');
    testGraph.add_edge('Node 2', 'Node 3');
    testGraph.add_edge('Node 2', 'Node 4');
    testGraph.add_edge('Node 3', 'Node 4');
    testGraph.add_edge('Node 4', 'Node 5');
    /****************************************************/

    test('Path from 0 to 3 with no PathfindingStrategy', () => {
        testGraph.setPathfindingStrategy('none');

        const expected_answer: number[][] = [];

        expect(testGraph.find_path('Node 0', 'Node 3')).toStrictEqual(expected_answer);
    });

    test('Path from 0 to 3 with Dijkstra', () => {
        testGraph.setPathfindingStrategy('Dijkstra');
        const node_0 = testGraph.find_node_by_id('Node 0');
        const node_2 = testGraph.find_node_by_id('Node 2');
        const node_3 = testGraph.find_node_by_id('Node 3');

        const expected_nodes = [node_0, node_2, node_3];
        const expected_answer = expected_nodes.map(get_position);

        expect(testGraph.find_path('Node 0', 'Node 3')).toStrictEqual(expected_answer);
    });

    test('Path from 1 to 4 with Dijkstra', () => {
        const expected_answer = [
            [260, 10],
            [130, 210],
            [140, 460],
        ];

        const path = testGraph.find_path('Node 1', 'Node 4');
        expect(path).toStrictEqual(expected_answer);
    });

    test('Path from 0 to 5 with DFS', () => {
        testGraph.setPathfindingStrategy('DFS');
        const node_0 = testGraph.find_node_by_id('Node 0');
        const node_2 = testGraph.find_node_by_id('Node 2');
        const node_1 = testGraph.find_node_by_id('Node 1');
        const node_5 = testGraph.find_node_by_id('Node 5');

        const expected_nodes = [node_0, node_2, node_1, node_5];
        const expected_answer = expected_nodes.map(get_position);

        expect(testGraph.find_path('Node 0', 'Node 5')).toStrictEqual(expected_answer);
    });

    test('Path from 0 to 3 with DFS', () => {
        testGraph.setPathfindingStrategy('DFS');
        const node_0 = testGraph.find_node_by_id('Node 0');
        const node_2 = testGraph.find_node_by_id('Node 2');
        const node_1 = testGraph.find_node_by_id('Node 1');
        const node_5 = testGraph.find_node_by_id('Node 5');
        const node_4 = testGraph.find_node_by_id('Node 4');
        const node_3 = testGraph.find_node_by_id('Node 3');

        const expected_nodes = [node_0, node_2, node_1, node_5, node_4, node_3];
        const expected_answer = expected_nodes.map(get_position);

        expect(testGraph.find_path('Node 0', 'Node 3')).toStrictEqual(expected_answer);
    });

    test('BFS 0 to 3', () => {
        testGraph.setPathfindingStrategy('BFS');

        const node_0 = testGraph.find_node_by_id('Node 0');
        const node_2 = testGraph.find_node_by_id('Node 2');
        const node_3 = testGraph.find_node_by_id('Node 3');

        const expected_nodes = [node_0, node_2, node_3];
        const expected_answer = expected_nodes.map(get_position);

        expect(testGraph.find_path('Node 0', 'Node 3')).toStrictEqual(expected_answer);
    });

    test('BFS 1 to 4', () => {
        testGraph.setPathfindingStrategy('BFS');
        const expected_answer = [
            [260, 10],
            [130, 210],
            [140, 460],
        ];

        expect(testGraph.find_path('Node 1', 'Node 4')).toStrictEqual(expected_answer);
    });

    test('BFS 5 to 3', () => {
        testGraph.setPathfindingStrategy('BFS');
        const expected_answer = [
            [250, 320],
            [140, 460],
            [385, 320],
        ];
        expect(testGraph.find_path('Node 5', 'Node 3')).toStrictEqual(expected_answer);
    });
});
