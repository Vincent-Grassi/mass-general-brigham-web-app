enum NODE_TYPE {
    endpoint,
    intermediate,
}

export class PathfindingNode {
    private m_id: number;
    private m_latitude: number;
    private m_longitude: number;
    private node_type: NODE_TYPE;

    constructor(id: number, latitude: number, longitude: number, node_type?: NODE_TYPE) {
        this.m_id = id;
        this.m_latitude = latitude;
        this.m_longitude = longitude;
        if (node_type) {
            this.node_type = node_type;
        } else {
            this.node_type = NODE_TYPE.intermediate;
        }
    }

    public getID(): number {
        return this.m_id;
    }
    public setID(id: number): void {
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
}

export namespace premade_nodes {
    export const not_found = new PathfindingNode(-1, -1, -1);
}
