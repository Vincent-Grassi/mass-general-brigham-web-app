import { useState } from 'react';
import ChestnutMap1Edit from '@/components/Maps/ChestnutMap1Edit.tsx';
import PatriotMap1Edit from '@/components/Maps/PatriotMap1Edit.tsx';
import PatriotMap3Edit from '@/components/Maps/PatriotMap3Edit.tsx';
import PatriotMap4Edit from '@/components/Maps/PatriotMap4Edit.tsx';
import LocationDropdown from '@/components/LocationDropdown.tsx';
import { Button } from '@/components/ui/button.tsx';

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
                        <ChestnutMap1Edit
                            parkingID={3}
                            departmentID={22}
                            type="graph"
                            className="w-full h-full"
                        />
                    </div>
                )}
                {/* Patriot */}
                {selectedLocation === 'patriot' && (
                    <>
                        <div className="flex flex-col gap-2 bg-white/80 p-2 shadow-md">
                            <Button variant="ghost" onClick={() => setFloor(1)}>
                                Floor 1
                            </Button>
                            <Button variant="ghost" onClick={() => setFloor(3)}>
                                Floor 3
                            </Button>
                            <Button variant="ghost" onClick={() => setFloor(4)}>
                                Floor 4
                            </Button>
                        </div>
                        <div className="w-full h-full">
                            {floor === 1 && (
                                <PatriotMap1Edit
                                    parkingID={3}
                                    departmentID={22}
                                    type="graph"
                                    className="w-full h-full"
                                />
                            )}
                            {floor === 3 && (
                                <PatriotMap3Edit
                                    parkingID={3}
                                    departmentID={22}
                                    type="graph"
                                    className="w-full h-full"
                                />
                            )}
                            {floor === 4 && (
                                <PatriotMap4Edit
                                    parkingID={3}
                                    departmentID={22}
                                    type="graph"
                                    className="w-full h-full"
                                />
                            )}
                        </div>
                    </>
                )}
            </div>
        </>
    );
};
export default MapEditor;
