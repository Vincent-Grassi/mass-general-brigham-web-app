import React, { useState } from 'react';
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
import Map from './../components/Map';

import GoogleMapComponent from '@/components/GoogleMapComponent.tsx';
import { MapDisplay } from '@/components/GoogleMapsDIsplay.tsx';
import DirectoryComponent from '@/components/DirectoryComponent.tsx';

const Directory = () => {
    const [destination, setDestination] = useState<string>('');
    const [uselocation, setUselocation] = useState<number>(0);
    const [departments, setDepartments] = useState<string[]>([]);
    const [label, setLabel] = useState<string>('Pick Location');
    const [depLabel, setDepartmentLabel] = useState<string>('Dep Label');
    const [selectedLocation, setSelectedLocation] = useState<string>('');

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
            setDepartments(data);
            console.log('departments', departments);
            console.log('data', data);
            console.log('full', full);
            console.log('full0', full[0]);
            console.log(location);
            // setDepartments(locations[location]);
            setLabel(location);
            setDestination(full[0].address);
            console.log('set destination', destination);
        } catch (err) {
            console.error(err);
            setDepartments([]);
        }
    };

    const locationOptions = [
        { label: 'Chestnut Hill', value: 'chestnut' },
        { label: 'Patriot Place', value: 'patriot' },
        { label: 'Main Campus', value: 'main' },
        { label: 'Faulkner', value: 'faulkner' },
    ];

    const [currentLocation, setCurrentLocation] = useState<google.maps.LatLng>();
    console.log(currentLocation);
    const getLocation = () => {
        navigator.geolocation.getCurrentPosition((position) => {
            console.log('position', position.coords.latitude, position.coords.longitude);
            setCurrentLocation(
                new google.maps.LatLng({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude,
                })
            );
        });
    };

    const [showGoogleMap, setShowGoogleMap] = useState(true);
    const toggleMap = () => {
        setShowGoogleMap((prev) => !prev);
    };
    /*
    const locations: { [key: string]: string[] } = {
        '850 Boylston St, Chestnut Hill': [
            'Allergy and Clinical Immunology',
            'Backup Child Care Center',
            'Brigham Obstetrics and Gynecology Group',
            'Brigham Physicians Group',
            'Brigham Psychiatric Specialities',
            'Center for Pain Medicine',
            "Crohn's and Colitis Center",
            'Endoscopy Center',
            "Gretchen S. and Edward A. Fish Center for Women's Health",
            'Laboratory',
            'Multi-Speciality Clinic',
            'Osher Clinical Center for Integrative Health',
            'Patient Financial Services',
            'Pharmacy',
            'Radiology',
            'Radiology, MRI/CT scan',
            'Rehabilitation Services',
        ],

        '20 Patriot Pl, Foxborough MA': [],

        '22 Patriot Pl, Foxborough MA': [],
    };

     */

    return (
        <div className="relative">
            {' '}
            {label !== 'Pick Location' && (
                <div className="absolute top-4 right-4 z-50">
                    <DirectoryComponent location={selectedLocation} />
                </div>
            )}
            <div className="bg-sky-50 flex align-top justify-center text-red-600 text-center items-center text-[24px]">
                <p>{depLabel}</p> {/* Display the value of selected*/}
            </div>
            <div className="h-screen flex flex-row p-4 gap-4 h-full">
                <div className="flex flex-col w-[20%]">
                    <div className="pb-2">
                        <Button
                            variant="ghost"
                            className="bg-sky-50 text-sm w-full text-center whitespace-break-spaces"
                            onClick={() => {
                                getLocation();
                                setUselocation(uselocation + 1);
                                console.log(true);
                            }}
                        >
                            <p> Use my Location</p>
                        </Button>
                    </div>
                    <div className="pb-2">
                        <Button
                            variant="ghost"
                            className="bg-sky-50 text-sm w-full text-center whitespace-break-spaces"
                            onClick={() => toggleMap()}
                        >
                            <p> Switch View</p>
                        </Button>
                    </div>
                    <div className="bg-sky-50 p-4 flex justify-center">
                        <DropdownMenu>
                            <DropdownMenuTrigger className="w-full">
                                <div className="p-5">{label}</div>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-full">
                                <DropdownMenuLabel>Locations</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuRadioGroup
                                    onValueChange={(val) => {
                                        const selected = locationOptions.find(
                                            (loc) => loc.value === val
                                        );
                                        if (selected) {
                                            setLabel(selected.label);
                                            setSelectedLocation(selected.value); // Set the selected location
                                            handleLocation(selected.value);
                                        }
                                    }}
                                >
                                    {locationOptions.map((loc) => (
                                        <DropdownMenuRadioItem key={loc.value} value={loc.value}>
                                            {loc.label}
                                        </DropdownMenuRadioItem>
                                    ))}
                                </DropdownMenuRadioGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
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
                                        onClick={() => setDepartmentLabel(dept)}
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
                        <p>{depLabel}</p> {/* Display the value of selected*/}
                    </div>
                    <div className="flex-grow bg-sky-50 flex items-center justify-center ">
                        {/*<GoogleMapComponent startPosition={currentLocation} origin={currentLocation} destination={destination}></GoogleMapComponent>*/}
                        {/*<Map />*/}
                        {showGoogleMap ? (
                            <MapDisplay
                                origin={currentLocation}
                                address={destination}
                                useUser={uselocation}
                            />
                        ) : (
                            <Map />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Directory;
