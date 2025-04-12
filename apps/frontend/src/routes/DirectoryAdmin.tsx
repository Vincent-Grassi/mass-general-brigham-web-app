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
import Map from './../components/Map';
import GoogleMapComponent from '@/components/GoogleMapComponent.tsx';
import { MapDisplay } from '@/components/GoogleMapsDIsplay.tsx';
import DirectoryComponent from '@/components/DirectoryComponent.tsx';
import DirectoryDepartmentDetails from '@/components/DirectoryDepartmentDetails.tsx';

const Directory = () => {
    const [destination, setDestination] = useState<string>('');
    const [uselocation, setUselocation] = useState<number>(0);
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
            setDestination(full[0].address); // Set the address for the destination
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

    const [showGoogleMap, setShowGoogleMap] = useState(true);
    const toggleMap = () => {
        setShowGoogleMap((prev) => !prev);
    };

    useEffect(() => {
        if (selectedLocation) {
            handleLocation(selectedLocation);
        }
    }, [selectedLocation]); // Trigger API call whenever selectedLocation changes

    const [departmentID, setDepartmentID] = useState<number>(3);
    const [parkingID, setParkingID] = useState<number>(22);

    const lookup = [
        { name: 'Allergy and Clinical Immunology', id: 3, parking: 22 },
        { name: 'Backup Child Care Center', id: 3, parking: 22 },
        { name: 'Brigham Obstetrics and Gynecology Group', id: 3, parking: 22 },
        { name: 'Brigham Physicians Group', id: 3, parking: 22 },
        { name: 'Brigham Psychiatric Specialities', id: 3, parking: 22 },
        { name: 'Center for Pain Medicine', id: 3, parking: 22 },
        { name: "Crohn's and Colitis Center", id: 3, parking: 22 },
        { name: 'Endoscopy Center', id: 3, parking: 22 },
        { name: "Gretchen S. and Edward A. Fish Center for Women's Health", id: 3, parking: 22 },
        { name: 'Laboratory', id: 12, parking: 22 },
        { name: 'Multi-Speciality Clinic', id: 4, parking: 22 },
        { name: 'Osher Clinical Center for Integrative Health', id: 3, parking: 22 },
        { name: 'Patient Financial Services', id: 3, parking: 22 },
        { name: 'Pharmacy', id: 3, parking: 22 },
        { name: 'Radiology', id: 3, parking: 22 },
        { name: 'Radiology, MRI/CT scan', id: 15, parking: 22 },
        { name: 'Rehabilitation Services', id: 3, parking: 22 },
    ];
    const handlePath = (location: string) => {
        const depID = lookup.find((e) => e.name === location);
        if (depID) {
            setDepartmentID(depID.id);
            setParkingID(depID.parking);
        }
    };

    const dropDownSubmit = (location: string) => {
        setDepartmentLabel(location);
        handlePath(location);
        console.log('Hi, Im trying to go somewhere');
    };

    return (
        <div className="relative">
            {' '}
            {label !== 'Pick Location' && (
                <div className="absolute top-4 right-4 z-50">
                    <DirectoryComponent location={selectedLocation} />
                </div>
            )}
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
                                const selected = locationOptions.find((loc) => loc.value === val);
                                if (selected) {
                                    setLabel(selected.label);
                                    setSelectedLocation(selected.value); //Set the selected location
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
        </div>
    );
};

export default Directory;
