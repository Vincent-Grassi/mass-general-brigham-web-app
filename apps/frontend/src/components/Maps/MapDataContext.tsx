import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Node {
    id: string;
    latitude: number;
    longitude: number;
    floor: number;
    building: string;
    is_outside: boolean;
    node_type?: string;
}

export interface Edge {
    originID: string;
    destinationID: string;
}

interface MapDataContextType {
    nodes: Node[];
    edges: Edge[];
    //useReducer -> updates state and re-renders
    setNodes: React.Dispatch<React.SetStateAction<Node[]>>;
    setEdges: React.Dispatch<React.SetStateAction<Edge[]>>;
}

const MapDataContext = createContext<MapDataContextType | null>(null);

export const useMapData = () => {
    const context = useContext(MapDataContext);
    if (!context) throw new Error('no MapDataProvider');
    return context;
};

export const MapDataProvider = ({ children }: { children: ReactNode }) => {
    const [nodes, setNodes] = useState<Node[]>([]);
    const [edges, setEdges] = useState<Edge[]>([]);

    return (
        <MapDataContext.Provider value={{ nodes, edges, setNodes, setEdges }}>
            {children}
        </MapDataContext.Provider>
    );
};
