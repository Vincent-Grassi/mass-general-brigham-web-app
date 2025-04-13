import React, { useState, useEffect } from 'react';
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
import { MapDisplay } from '@/components/GoogleMapsDIsplay.tsx';
import { LoadScript } from '@react-google-maps/api';
import DirectoryComponent from '@/components/DirectoryComponent.tsx';
import DirectoryDepartmentDetails from '@/components/DirectoryDepartmentDetails.tsx';
import AutocompleteLocationSearch from "@/components/AutocompleteLocationSearch.tsx";
import LocationDropdown from '@/components/LocationDropdown.tsx';

const Directory = () => {
    const [destination, setDestination] = useState<string>('');
    const [departments, setDepartments] = useState<string[]>([]);
    const [depLabel, setDepartmentLabel] = useState<string>('Dep Label');
    const [selectedLocation, setSelectedLocation] = useState<string>('');
    const [startLocation, setStartLocation] = useState<google.maps.LatLng>();
    const [selectedDepartment, setSelectedDepartment] = useState<string>('');
    const [googleLoaded, setGoogleLoaded] = useState<boolean>(false);
    const apiLibraries: google.maps.Library[] = ['places', 'maps', 'geocoding', 'geometry', 'core', 'drawing'];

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
        { name: 'Brigham Obstetrics and Gynecology Group', id: 8, parking: 22 },
        { name: 'Brigham Physicians Group', id: 3, parking: 22 },
        { name: 'Brigham Psychiatric Specialities', id: 3, parking: 22 },
        { name: 'Center for Pain Medicine', id: 3, parking: 22 },
        { name: "Crohn's and Colitis Center", id: 3, parking: 22 },
        { name: 'Endoscopy Center', id: 3, parking: 22 },
        { name: "Gretchen S. and Edward A. Fish Center for Women's Health", id: 3, parking: 22 },
        { name: 'Laboratory', id: 12, parking: 22 },
        { name: 'Multi-Speciality Clinic', id: 4, parking: 25 },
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
        <LoadScript
            googleMapsApiKey={import.meta.env.VITE_GOOGLE_API_KEY}
            libraries = {apiLibraries}
            onLoad={() => {
                console.log('Google Maps API loaded successfully.');
                setGoogleLoaded(true);
            }}
            onError={() => {
                console.error('Error loading Google Maps API.');
                setGoogleLoaded(false);
            }}
        >
            <div className="h-screen">
                <div className="h-screen flex flex-row p-4 gap-4 h-full">
                    <div className="flex flex-col w-[20%]">
                        <div className="pb-2">
                            <Button
                                variant="ghost"
                                className="bg-sky-50 text-sm w-full text-center whitespace-break-spaces"
                                onClick={() => toggleMap()}
                            >
                                <p> Switch View</p>
                            </Button>
                        </div>

                        {googleLoaded ? (
                            <AutocompleteLocationSearch setStartLocation={setStartLocation} />
                        ) : (
                            <p>The Google Maps API did not load. Please check your connection or try again later.</p>
                        )}

                        <div className="p-4 flex justify-center flex-col">
                            <LocationDropdown
                                onSelect={(value) => {
                                    setSelectedLocation(value);
                                }}
                            />
                            <DropdownMenu>
                                <DropdownMenuTrigger className="w-full bg-sky-700">
                                    <div className="p-5">{depLabel}</div>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-full">
                                    <DropdownMenuLabel>Departments</DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuRadioGroup
                                        onValueChange={(val) => {
                                            setDepartmentLabel(val);
                                            dropDownSubmit(val);
                                        }}
                                    >
                                        {departments.map((dept) => (
                                            <DropdownMenuRadioItem key={dept} value={dept}>
                                                {dept}
                                            </DropdownMenuRadioItem>
                                        ))}
                                    </DropdownMenuRadioGroup>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                    <div className="flex flex-col w-[80%]">
                        <div className="bg-sky-50 flex align-top justify-center text-red-600 text-center items-center text-[24px]">
                            <p>{depLabel}</p>
                            {/* Display the value of selected*/}
                        </div>
                        <div className="flex-grow bg-sky-50 flex items-center justify-center ">
                            {showGoogleMap ? (
                                googleLoaded ? (
                                    <MapDisplay
                                        origin={startLocation}
                                        address={destination}
                                        useUser={false}
                                    />
                                ) : (
                                    <p>The Google Maps API did not load. Please check your connection or try again later.</p>
                                )
                            ) : (
                                <Map parkingID={parkingID} departmentID={departmentID} />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </LoadScript>
    );
};

export default Directory;
