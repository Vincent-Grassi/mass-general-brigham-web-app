import { PathfindingNode } from 'common/src/pathfindingNode.ts';

export interface path {
    path: PathfindingNode[];
    direction: [string, number, string][];
}

export default path;
