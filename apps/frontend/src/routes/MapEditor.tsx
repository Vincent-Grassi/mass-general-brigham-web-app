import { useState } from 'react';
import LocationDropdown from '@/components/LocationDropdown.tsx';
import { Button } from '@/components/ui/button.tsx';
import MapEditorPage from '@/components/Maps/MapEditorPage';
import { mapConfigs } from '@/components/Maps/MapEditConfig';
import InstructionPopups from '@/components/Maps/InstructionPopups';
import MapConfigProps from '@/components/Maps/MapEditConfig';
import AdminProtectedRoute from '@/components/AdminProtectedRoutes.tsx';

const MapEditor: () => JSX.Element = () => {
    const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
    const [floor, setFloor] = useState<number>(1);
    const [instructionsOpen, setInstructionsOpen] = useState(false);

    // set config based on location and floor
    const config: MapConfigProps = mapConfigs[selectedLocation!]?.[floor];

    return (
        <AdminProtectedRoute>
            <>
                <div className="pb-2 flex flex-col w-full">
                    <LocationDropdown
                        onSelect={(value: string) => {
                            setSelectedLocation(value);
                            setFloor(1);
                        }}
                    />
                </div>
                <div className="h-screen flex flex-col w-full">
                    {selectedLocation && config && (
                        <>
                            <div className="absolute bottom-10 left-5 flex flex-col gap-2 shadow-md p-2 z-10">
                                <Button onClick={() => setInstructionsOpen(true)}>
                                    Instructions
                                </Button>
                            </div>
                            {selectedLocation === 'patriot' && (
                                <div className="absolute top-50 right-5 flex flex-col gap-2 shadow-md p-2 z-10">
                                    <Button onClick={(): void => setFloor(1)}>Floor 1</Button>
                                    <Button onClick={(): void => setFloor(3)}>Floor 3</Button>
                                    <Button onClick={(): void => setFloor(4)}>Floor 4</Button>
                                </div>
                            )}
                            {selectedLocation === 'main' && (
                                <div className="absolute top-50 right-5 flex flex-col gap-2 shadow-md p-2 z-10">
                                    <Button onClick={(): void => setFloor(1)}>Floor 1</Button>
                                    <Button onClick={(): void => setFloor(2)}>Floor 2</Button>
                                </div>
                            )}
                            <MapEditorPage
                                overlayImage={config.overlayImage}
                                center={config.center}
                                bounds={config.bounds}
                                floor={floor}
                                building={config.building}
                            />
                        </>
                    )}
                </div>
                <InstructionPopups
                    open={instructionsOpen}
                    onClose={() => setInstructionsOpen(false)}
                />
            </>
        </AdminProtectedRoute>
    );
};

export default MapEditor;
