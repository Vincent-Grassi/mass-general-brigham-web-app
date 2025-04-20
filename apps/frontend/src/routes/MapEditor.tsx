import { useState } from 'react';
import ChestnutMap1Edit from '@/components/Maps/ChestnutMap1Edit.tsx';
import PatriotMap1Edit from '@/components/Maps/PatriotMap1Edit.tsx';
import LocationDropdown from '@/components/LocationDropdown.tsx';

const MapEditor = () => {
    const [selectedLocation, setSelectedLocation] = useState<string | null>(null);

    return (
        <>
            <div className="pb-2 flex flex-col w-full">
                <LocationDropdown
                    onSelect={(value) => {
                        setSelectedLocation(value);
                    }}
                />
            </div>

            <div className="h-screen flex flex-col w-full">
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

                {selectedLocation === 'patriot' && (
                    <div className="w-full h-full">
                        <PatriotMap1Edit
                            parkingID={3}
                            departmentID={22}
                            type="graph"
                            className="w-full h-full"
                        />
                    </div>
                )}
            </div>
        </>
    );
};

export default MapEditor;
