import React, { useState, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import LocationDropdown from '@/components/LocationDropdown.tsx';
import DefaultDirectoryPage from '@/components/directoryPages/chestnutDirectory/exampleDirectoryPage.tsx';
import { FlickeringGrid } from '@/components/ui/flickering-grid';

const DirectoryInfo: () => JSX.Element = () => {
    const [departments, setDepartments] = useState<string[]>([]);
    const [selectedLocation, setSelectedLocation] = useState<string>('');
    const [selectedDepartment, setSelectedDepartment] = useState<string>('');

    const handleLocation: (location: string) => Promise<void> = async (location: string) => {
        try {
            const response: Response = await fetch(
                `/api/directory/by-location/${encodeURIComponent(location)}`
            );
            const fullResponse: Response = await fetch(
                `/api/directory/by-location-all/${encodeURIComponent(location)}`
            );
            // if (!response.ok) throw new Error('Failed to fetch departments');
            const full = await fullResponse.json();
            const data = await response.json();
            console.log(location, data);
            console.log(full);
            setDepartments(data);
        } catch (err) {
            console.error(err);
            setDepartments([]); // Reset departments on error
        }
    };

    useEffect((): void => {
        if (selectedLocation) {
            handleLocation(selectedLocation);
        }
    }, [selectedLocation]); // Trigger API call whenever selectedLocation changes

    return (
        <div className="h-screen flex flex-row p-4 gap-4">
            <div className="flex flex-col w-[20%] h-screen">
                <div className="p-4 flex justify-center flex-col">
                    <LocationDropdown
                        onSelect={(value: string): void => {
                            setSelectedLocation(value);
                            setSelectedDepartment('');
                        }}
                    />
                </div>
                <ScrollArea className="bg-sky-50 p-4 flex justify-center h-screen overflow-auto mt-3">
                    {/* Sidebar*/}
                    <div>
                        {departments.map(
                            (dept: string): JSX.Element => (
                                <div
                                    key={dept}
                                    className="flex items-center justify-center w-full py-1"
                                >
                                    <Button
                                        variant="ghost"
                                        className="text-sm w-full text-center whitespace-break-spaces"
                                        onClick={(): void => {
                                            setSelectedDepartment(dept);
                                        }}
                                    >
                                        {dept}
                                    </Button>
                                </div>
                            )
                        )}
                    </div>
                </ScrollArea>
            </div>

            <div className="flex flex-col w-full">
                <div className="flex justify-start max-w-full max-h-full">
                    {selectedLocation && selectedDepartment && (
                        <div className="max-w-full">
                            <DefaultDirectoryPage
                                location={selectedLocation}
                                department={selectedDepartment}
                            ></DefaultDirectoryPage>
                        </div>
                    )}
                    {!selectedDepartment && (
                        <div className="relative rounded-lg w-full min-h-[800px] bg-background  border">
                            <FlickeringGrid
                                className="z-0 absolute inset-0 size-full"
                                squareSize={10}
                                gridGap={6}
                                color="#033F73"
                                maxOpacity={0.5}
                                flickerChance={0.1}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DirectoryInfo;
