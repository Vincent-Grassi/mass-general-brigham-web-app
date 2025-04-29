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

            {/*right side of the page*/}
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
                        <div className="relative rounded-lg w-full min-h-[400px] bg-background  border">
                            <div className="flex w-full h-full min-h-[600px] bg-white">
                                <div className="w-1/2 bg-primary text-white flex flex-col justify-center px-12 py-10">
                                    <h1 className="text-4xl font-bold mb-6">Plan a Visit With Us</h1>
                                    <p className="text-lg">
                                        Whether it's your first time or a return visit, we're committed to making your experience smooth and stress-free.
                                        Learn more about what to expect, how to get here, and services available to support you and your loved ones.
                                    </p>
                                </div>
                                <div className="w-1/2 relative">
                                    <img
                                        src="/plan-a-visit-photo.png"
                                        alt="Friendly hospital staff assisting visitors"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DirectoryInfo;
