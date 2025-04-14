import React, { useState, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import DirectoryDepartmentDetails from '@/components/DirectoryDepartmentDetails.tsx';
import LocationDropdown from '@/components/LocationDropdown.tsx';
import DefaultDirectoryPage from '@/components/directoryPages/chestnutDirectory/exampleDirectoryPage.tsx';

const DirectoryInfo = () => {
    const [departments, setDepartments] = useState<string[]>([]);
    const [depLabel, setDepartmentLabel] = useState<string>('Dep Label');
    const [selectedLocation, setSelectedLocation] = useState<string>('');
    const [selectedDepartment, setSelectedDepartment] = useState<string>('');

    const handleLocation = async (location: string) => {
        try {
            const response = await fetch(
                `/api/directory/by-location/${encodeURIComponent(location)}`
            );
            const fullresponse = await fetch(
                `/api/directory/by-location-all/${encodeURIComponent(location)}`
            );
            if (!response.ok) throw new Error('Failed to fetch departments');
            const full = await fullresponse.json();
            const data = await response.json();
            console.log(location, data);
            console.log(full);
            setDepartments(data);
        } catch (err) {
            console.error(err);
            setDepartments([]); // Reset departments on error
        }
    };

    useEffect(() => {
        if (selectedLocation) {
            handleLocation(selectedLocation);
        }
    }, [selectedLocation]); // Trigger API call whenever selectedLocation changes

    return (
        <div className="h-screen flex flex-row p-4 gap-4">
            <div className="flex flex-col w-[20%] h-screen">
                <div className="p-4 flex justify-center flex-col">
                    <LocationDropdown
                        onSelect={(value) => {
                            setSelectedLocation(value);
                        }}
                    />
                </div>
                <ScrollArea className="bg-sky-50 p-4 flex justify-center h-screen overflow-auto mt-3">
                    {/* Sidebar*/}
                    <div>
                        {departments.map((dept) => (
                            <div
                                key={dept}
                                className="flex items-center justify-center w-full py-1"
                            >
                                <Button
                                    variant="ghost"
                                    className="text-sm w-full text-center whitespace-break-spaces"
                                    onClick={() => {
                                        setDepartmentLabel(dept);
                                        setSelectedDepartment(dept);
                                    }}
                                >
                                    {dept}
                                </Button>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </div>

            <div className="flex flex-col w-full">
                <div className="bg-sky-50 flex align-top justify-center text-red-600 text-center items-center text-[24px]">
                    <p>{depLabel}</p>
                    {/* Display the value of selected*/}
                </div>
                <div className="flex justify-start max-w-full max-h-full">
                    {selectedLocation && selectedDepartment && (
                        <div className="max-w-full">
                            {/*<DirectoryDepartmentDetails*/}
                            {/*    location={selectedLocation}*/}
                            {/*    department={selectedDepartment}*/}
                            {/*/>*/}
                            <DefaultDirectoryPage
                                location={selectedLocation}
                                department={selectedDepartment}
                            ></DefaultDirectoryPage>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DirectoryInfo;
