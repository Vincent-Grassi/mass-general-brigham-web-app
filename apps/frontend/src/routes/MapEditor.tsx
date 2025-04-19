import ChestnutMap1Edit from '@/components/Maps/ChestnutMap1Edit.tsx';
import PatriotMap1Edit from '@/components/Maps/PatriotMap1Edit.tsx';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

const MapEditor = () => {
    return (
        <div className="flex flex-row w-full h-[500px] gap-4">
            <div className="w-1/2 h-full">
                <ChestnutMap1Edit
                    parkingID={3}
                    departmentID={22}
                    type="graph"
                    className="w-full h-full"
                />
            </div>
            <div className="w-1/2 h-full">
                <PatriotMap1Edit
                    parkingID={3}
                    departmentID={22}
                    type="graph"
                    className="w-full h-full"
                />
            </div>
        </div>
    );
};

export default MapEditor;
