import { useState } from 'react';
import LocationDropdown from '@/components/LocationDropdown.tsx';
import { Button } from '@/components/ui/button.tsx';
import MapEditorPage from '@/components/Maps/MapEditorPage';
import { mapConfigs } from '@/components/Maps/MapEditConfig';
import InstructionPopups from '@/components/Maps/InstructionPopups';
import MapConfigProps from '@/components/Maps/MapEditConfig';
import AdminProtectedRoute from '@/components/AdminProtectedRoutes.tsx';

const MapEditor: () => JSX.Element = () => {
    const [selectedLocation, setSelectedLocation] = useState<string | null>('chestnut');
    const [floor, setFloor] = useState<number>(1);
    const [instructionsOpen, setInstructionsOpen] = useState(false);

    // set config based on location and floor
    const config: MapConfigProps = mapConfigs[selectedLocation!]?.[floor];

    // TODO: make instruction button relative to map editor card
    return (
        <AdminProtectedRoute>
            <>
                <div className="h-screen flex flex-col w-full relative">
                    <div className="absolute top-10 right-5 z-50">
                        <LocationDropdown
                            className="w-[350px]"
                            onSelect={(value: string) => {
                                setSelectedLocation(value);
                                setFloor(1);
                            }}
                        />
                    </div>
                    {selectedLocation && config && (
                        <>
                            <div className="absolute bottom-28 left-5 flex flex-col gap-2 p-2 z-10">
                                <Button onClick={() => setInstructionsOpen(true)}>
                                    Instructions
                                </Button>
                            </div>
                            <InstructionPopups
                                open={instructionsOpen}
                                onClose={() => setInstructionsOpen(false)}
                            />
                            {selectedLocation === 'patriot' && (
                                <div className="absolute top-55 right-5 flex flex-col gap-2 p-2 z-10">
                                    <Button onClick={(): void => setFloor(1)}>Floor 1</Button>
                                    <Button onClick={(): void => setFloor(3)}>Floor 3</Button>
                                    <Button onClick={(): void => setFloor(4)}>Floor 4</Button>
                                </div>
                            )}
                            {selectedLocation === 'main' && (
                                <div className="absolute top-55 right-5 flex flex-col gap-2 p-2 z-10">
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
            </>
        </AdminProtectedRoute>
    );
};

export default MapEditor;
