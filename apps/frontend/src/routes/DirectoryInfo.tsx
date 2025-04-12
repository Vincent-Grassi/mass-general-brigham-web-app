import React, { useState, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import DirectoryDepartmentDetails from '@/components/DirectoryDepartmentDetails.tsx';
import LocationDropdown from '@/components/LocationDropdown.tsx';

const DirectoryInfo = () => {
    const [departments, setDepartments] = useState<string[]>([]);
    const [label, setLabel] = useState<string>('Pick Location');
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

    const locationOptions = [
        { label: 'Chestnut Hill', value: 'chestnut' },
        { label: 'Patriot Place', value: 'patriot' },
        { label: 'Main Campus', value: 'main' },
        { label: 'Faulkner', value: 'faulkner' },
    ];

    const [currentLocation, setCurrentLocation] = useState<google.maps.LatLng>();

    const getLocation = () => {
        navigator.geolocation.getCurrentPosition((position) => {
            setCurrentLocation(
                new google.maps.LatLng({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                })
            );
        });
    };
    useEffect(() => {
        if (selectedLocation) {
            handleLocation(selectedLocation);
        }
    }, [selectedLocation]); // Trigger API call whenever selectedLocation changes

    const dropDownSubmit = (location: string) => {
        setDepartmentLabel(location);
        console.log('Hi, Im trying to go somewhere');
    };

    return (
        <div className="relative">
            <div className="h-screen flex flex-row p-4 gap-4 h-full">
                <div className="flex flex-col w-[20%]">
                    <div className="p-4 flex justify-center flex-col">
                        <LocationDropdown
                            onSelect={(value, label) => {
                                setSelectedLocation(value);
                                setLabel(label);
                            }}
                        />
                        {/*<DropdownMenu>*/}
                        {/*    <DropdownMenuTrigger className="w-full bg-sky-50">*/}
                        {/*        <div className="p-5">{label}</div>*/}
                        {/*    </DropdownMenuTrigger>*/}
                        {/*    <DropdownMenuContent className="w-full">*/}
                        {/*        <DropdownMenuLabel>Locations</DropdownMenuLabel>*/}
                        {/*        <DropdownMenuSeparator />*/}
                        {/*        <DropdownMenuRadioGroup*/}
                        {/*            onValueChange={(val) => {*/}
                        {/*                const selected = locationOptions.find(*/}
                        {/*                    (loc) => loc.value === val*/}
                        {/*                );*/}
                        {/*                if (selected) {*/}
                        {/*                    setLabel(selected.label);*/}
                        {/*                    setSelectedLocation(selected.value);*/}
                        {/*                }*/}
                        {/*            }}*/}
                        {/*        >*/}
                        {/*            {locationOptions.map((loc) => (*/}
                        {/*                <DropdownMenuRadioItem key={loc.value} value={loc.value}>*/}
                        {/*                    {loc.label}*/}
                        {/*                </DropdownMenuRadioItem>*/}
                        {/*            ))}*/}
                        {/*        </DropdownMenuRadioGroup>*/}
                        {/*    </DropdownMenuContent>*/}
                        {/*</DropdownMenu>*/}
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
                                            // setDepartmentLabel(dept);
                                            setSelectedDepartment(dept);
                                            dropDownSubmit(dept);
                                        }}
                                    >
                                        {dept} {/* Name on Button*/}
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </div>

                <div className="flex flex-col w-[80%]">
                    <div className="bg-sky-50 flex align-top justify-center text-red-600 text-center items-center text-[24px]">
                        <p>{depLabel}</p>
                        {/* Display the value of selected*/}
                    </div>
                    <div className="flex justify-start my-4 ml-[270px]">
                        {selectedLocation && selectedDepartment && (
                            <div className="max-w-4xl">
                                <DirectoryDepartmentDetails
                                    location={selectedLocation}
                                    department={selectedDepartment}
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DirectoryInfo;
