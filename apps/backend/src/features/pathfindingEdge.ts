import { PathfindingNode } from 'common/src/pathfindingNode.ts';

export class PathfindingEdge {
    private m_node_a: PathfindingNode;
    private m_node_b: PathfindingNode;
    private m_length: number;

    /**
     * Creates a new edge between two nodes.
     * Edge length is *squared* distance between the nodes.
     * @param node_a Node A
     * @param node_b Node B
     * @param length Automatically calculated if not specified. Only specify if node is between floors.
     */
    constructor(node_a: PathfindingNode, node_b: PathfindingNode, length?: number) {
        this.m_node_a = node_a;
        this.m_node_b = node_b;
        this.m_length = length ? length : this.calculateSquaredLength();
    }

    private calculateSquaredLength(): number {
        return (
            (this.m_node_b.getLatitude() - this.m_node_a.getLatitude()) ** 2 +
            (this.m_node_b.getLongitude() - this.m_node_a.getLongitude()) ** 2
        );
    }

    public getNodeA(): PathfindingNode {
        return this.m_node_a;
    }

    public getNodeB(): PathfindingNode {
        return this.m_node_b;
    }

    public getLength(): number {
        return this.m_length;
    }

    public setLength(new_length: number) {
        this.m_length = new_length;
    }
}
