import { Graph } from '../../../apps/backend/src/features/pathfindingGraph';
export class PathfindingNode {
    private m_id: string;
    private m_latitude: number;
    private m_longitude: number;
    private m_floor: number;

    private m_is_outside: boolean;
    private m_building: string;
    private m_node_type: string;

    constructor(
        id: string,
        latitude: number,
        longitude: number,
        floor: number,
        building?: string,
        is_outside?: boolean,
        node_type?: string
    ) {
        this.m_id = id;
        this.m_latitude = latitude;
        this.m_longitude = longitude;
        this.m_floor = floor;
        this.m_building = building ? building : 'unknown';
        this.m_is_outside = is_outside ? is_outside : false;
        this.m_node_type = node_type ? node_type : 'unknown';
    }

    public getID(): string {
        return this.m_id;
    }
    public setID(id: string): void {
        this.m_id = id;
    }

    public getLatitude(): number {
        return this.m_latitude;
    }

    public setLatitude(latitude: number): void {
        this.m_latitude = latitude;
    }

    public getLongitude(): number {
        return this.m_longitude;
    }

    public setLongitude(longitude: number): void {
        this.m_longitude = longitude;
    }

    public getFloor(): number {
        return this.m_floor;
    }

    public setFloor(new_floor: number): void {
        this.m_floor = new_floor;
    }

    public getBuilding(): string {
        return this.m_building;
    }

    public setBuilding(building: string): void {
        this.m_building = building;
    }

    public getIsOutside(): boolean {
        return this.m_is_outside;
    }

    public setIsOutside(isOutside: boolean): void {
        this.m_is_outside = isOutside;
    }

    public getNodeType(): string {
        return this.m_node_type;
    }

    public setNodeType(nodeType: string): void {
        this.m_node_type = nodeType;
    }

    public getNeighbors(graph: Graph): PathfindingNode[] {
        const output: PathfindingNode[] = [];
        for (const edge of graph.getEdges()) {
            if (this.getID() === edge.getNodeA().getID()) {
                output.push(edge.getNodeB());
            } else if (this.getID() === edge.getNodeB().getID()) {
                output.push(edge.getNodeA());
            }
        }
        return output;
    }
}

export namespace premade_nodes {
    export const not_found = new PathfindingNode('', -1, -1, -1);
}
