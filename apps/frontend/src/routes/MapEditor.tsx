import { useState } from 'react';
import ChestnutMap1Edit from '@/components/Maps/ChestnutMap1Edit.tsx';
import PatriotMap1Edit from '@/components/Maps/PatriotMap1Edit.tsx';
import PatriotMap3Edit from '@/components/Maps/PatriotMap3Edit.tsx';
import PatriotMap4Edit from '@/components/Maps/PatriotMap4Edit.tsx';
import LocationDropdown from '@/components/LocationDropdown.tsx';
import { Button } from '@/components/ui/button.tsx';
import FaulknerMap1Edit from '@/components/Maps/FaulknerMap1Edit.tsx';

const MapEditor = () => {
    const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
    const [floor, setFloor] = useState<number>(1);

    return (
        <>
            <div className="pb-2 flex flex-col w-full">
                <LocationDropdown
                    onSelect={(value) => {
                        setSelectedLocation(value);
                        setFloor(1); // patriot floor 1 is default
                    }}
                />
            </div>
            <div className="h-screen flex flex-col w-full">
                {/* Chestnut */}
                {selectedLocation === 'chestnut' && (
                    <div className="w-full h-full">
                        <ChestnutMap1Edit />
                    </div>
                )}
                {selectedLocation === 'faulkner' && (
                    <div className="w-full h-full">
                        <FaulknerMap1Edit />
                    </div>
                )}
                {/* Patriot */}
                {selectedLocation === 'patriot' && (
                    <>
                        <div className="absolute top-50 right-5 flex flex-col gap-2 shadow-md p-2 z-10">
                            <Button onClick={() => setFloor(1)}>Floor 1</Button>
                            <Button onClick={() => setFloor(3)}>Floor 3</Button>
                            <Button onClick={() => setFloor(4)}>Floor 4</Button>
                        </div>
                        <div className="w-full h-full">
                            {floor === 1 && <PatriotMap1Edit />}
                            {floor === 3 && <PatriotMap3Edit />}
                            {floor === 4 && <PatriotMap4Edit />}
                        </div>
                    </>
                )}
            </div>
        </>
    );
};
export default MapEditor;
