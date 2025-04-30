import React, { useState, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import LocationDropdown from '@/components/LocationDropdown.tsx';
import DefaultDirectoryPage from '@/components/directoryPages/chestnutDirectory/exampleDirectoryPage.tsx';
import {AppointmentCard} from "@/components/AppointmentCard.tsx";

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
        <div className="flex flex-col min-h-screen w-full bg-background">
            <div className="w-full">
                <div className="flex">
                    <div className="w-full flex flex-row">
                        <div className="w-1/2 bg-secondary text-[#122140] flex flex-col justify-center px-12 py-10">
                            <h1 className="text-4xl font-bold mb-6">Plan a Visit With Us</h1>
                            <p className="text-lg">
                                Learn more about our hospital locations, how to get here, and services available to support you
                                and your loved ones.
                            </p>
                        </div>
                        <div className="w-1/2">
                            <img
                                src="/plan-a-visit-photo.png"
                                alt="Friendly hospital staff assisting visitors"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-row flex-grow p-4 gap-4">
                <div className="flex flex-col w-[20%]">
                    <div className="p-2">
                        <LocationDropdown
                            onSelect={(value: string): void => {
                                setSelectedLocation(value);
                                setSelectedDepartment('');
                            }}
                        />
                    </div>

                    <h2 className="border-3 bg-primary border-accent text-xl text-center text-white p-3 mt-6 mb-3">
                        Departments
                    </h2>

                    <ScrollArea className="bg-white border-3 border-primary p-2 rounded-lg overflow-auto max-h-[80vh]">
                        <div className="flex flex-col gap-2 w-full">
                            {departments.map((dept: string) => (
                                <Button
                                    key={dept}
                                    variant="ghost"
                                    className="hover:rounded-none text-sm w-full text-center whitespace-break-spaces py-2"
                                    onClick={() => setSelectedDepartment(dept)}
                                >
                                    {dept}
                                </Button>
                            ))}
                        </div>
                    </ScrollArea>
                </div>

                <div className="flex flex-col w-full">
                    {selectedLocation && selectedDepartment ? (
                        <DefaultDirectoryPage
                            location={selectedLocation}
                            department={selectedDepartment}
                        />
                    ) : (
                        <div
                            className="w-full min-h-[400px] bg-background border flex items-center justify-center text-center text-gray-500">
                            <p>Check out our different locations and their departments!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default DirectoryInfo;
