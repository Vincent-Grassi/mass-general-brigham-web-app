import { createContext, useContext } from 'react';

import path from '../contexts/context.type.ts';
import leaflet from 'leaflet';

type PathContextType = {
    currentPath: path | null;
    setPath: (path: path) => void;
};
export const PathContext = createContext<PathContextType | null>(null);

export function usePathContext() {
    const context = useContext(PathContext);
    if (!context) {
        console.log('path is undefined');
        throw new Error('path is undefined');
    }
    return context;
}

type MapContextType = {
    map: leaflet.Map | null;
    setMap: (map: leaflet.Map | null) => void;
};

export const MapContext = createContext<MapContextType | null>(null);

export function useMapContext() {
    const context = useContext(MapContext);
    if (!context) {
        console.log('map is undefined');
        throw new Error('map is undefined');
    }
    return context;
}

type PointContextType = {
    point: [number, number] | null;
    setPoint: (point: [number, number] | null) => void;
};

export const PointContext = createContext<PointContextType | null>(null);

export function usePointContext() {
    const context = useContext(PointContext);
    if (!context) {
        console.log('point is undefined');
        throw new Error('point is undefined');
    }
    return context;
}

type AlgoContextType = {
    algo: string;
    setAlgo: (algo: string) => void;
};

export default AlgoContextType;

export const AlgoContext = createContext<AlgoContextType | null>(null);

export function useAlgoContext() {
    const context = useContext(AlgoContext);
    if (!context) {
        console.log('point is undefined');
        throw new Error('point is undefined');
    }
    return context;
}

type SpeechTextType = {
    text: string;
    setText: (text: string) => void;
};

export const SpeechTextContext = createContext<SpeechTextType | null>(null);

export function useSpeechText() {
    const context = useContext(SpeechTextContext);
    if (!context) {
        console.log('speechText is undefined');
        throw new Error('speechText is undefined');
    }
    return context;
}

type googleDirectionsType = {
    directions: google.maps.DirectionsResult | null;
    setDirections: (directions: google.maps.DirectionsResult) => void;
};

export const GoogleDirectionContext = createContext<googleDirectionsType | null>(null);

export function useGoogleDirections() {
    const context = useContext(GoogleDirectionContext);
    if (!context) {
        console.log('googleDirections is undefined');
        throw new Error('googleDirections is undefined');
    }
    return context;
}
