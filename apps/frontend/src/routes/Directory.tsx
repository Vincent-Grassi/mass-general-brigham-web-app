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
import Map1 from './../components/Map1';
import Map2 from './../components/Map2';
import Map3 from './../components/Map3';
import { MapDisplay } from '@/components/GoogleMapsDIsplay.tsx';
import LocationDropdown from '@/components/LocationDropdown.tsx';

const Directory = () => {
    const [destination, setDestination] = useState<string>('');
    const [uselocation, setUselocation] = useState<number>(0);
    const [departments, setDepartments] = useState<string[]>([]);
    const [depLabel, setDepartmentLabel] = useState<string>('Dep Label');
    const [selectedLocation, setSelectedLocation] = useState<string>('');
    const [floor, setFloor] = useState<number>(1);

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

    const chestnutDepartments = [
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

    const patriotFloor1 = [
        { name: "Blood Draw/Phlebotomy", id: 1, parking: 20 },
        { name: "Cardiovascular Services", id: 2, parking: 20 },
        { name: "Pharmacy", id: 3, parking: 20 },
        { name: "Radiology", id: 4, parking: 20 },
        { name: "Urgent Care Center", id: 5, parking: 20 },
        { name: "Urology", id: 6, parking: 20 },
    ];

    const patriotFloor3 = [
        { name: "Allergy", id: 7, parking: 22 },
        { name: "Cardiac Arrhythmia", id: 8, parking: 22 },
        { name: "Dermatology", id: 9, parking: 22 },
        { name: "Endocrinology", id: 10, parking: 22 },
        { name: "Gastroenterology", id: 11, parking: 22 },
        { name: "Kidney (Renal) Medicine", id: 12, parking: 22 },
        { name: "Neurology", id: 13, parking: 22 },
        { name: "Neurosurgery", id: 14, parking: 22 },
        { name: "Ophthalmology", id: 15, parking: 22 },
        { name: "Optometry", id: 16, parking: 22 },
        { name: "Pulmonology", id: 17, parking: 22 },
        { name: "Rheumatology", id: 18, parking: 22 },
        { name: "Vein Care Services", id: 19, parking: 22 },
        { name: "Women's Health", id: 20, parking: 22 },
        { name: "Patient Financial Services", id: 21, parking: 22 },
    ];

    const patriotFloor4 = [
        { name: "Blood Draw/Phlebotomy", id: 22, parking: 22 },
        { name: "Community Room", id: 23, parking: 22 },
        { name: "Primary Care", id: 24, parking: 22 },
    ];

    const handlePath = (location: string) => {
        const allDepartments = [
            ...chestnutDepartments,
            ...patriotFloor1,
            ...patriotFloor3,
            ...patriotFloor4,
        ];
        const match = allDepartments.find((e) => e.name === location);
        if (match) {
            setDepartmentID(match.id);
            setParkingID(match.parking);
        }
    };

    const dropDownSubmit = (location: string) => {
        setDepartmentLabel(location);
        handlePath(location);
        console.log('Hi, Im trying to go somewhere');
    };

    const getDepartments = (): { name: string; id: number; parking: number }[] => {
        if (selectedLocation?.toLowerCase().includes('chestnut')) {
            return chestnutDepartments;
        } else if (selectedLocation === 'patriot') {
            if (floor === 1) return patriotFloor1;
            if (floor === 3) return patriotFloor3;
            if (floor === 4) return patriotFloor4;
        }
        return [];
    };

    return (
        <div className="h-screen">
            <div className="h-screen flex flex-row p-4 gap-4">
                <div className="flex flex-col w-[20%]">
                    <div className="pb-2">
                        <Button
                            variant="ghost"
                            className="bg-sky-50 text-sm w-full text-center whitespace-break-spaces"
                            onClick={() => {
                                getLocation();
                                setUselocation(uselocation + 1);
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
                                    {getDepartments()
                                        .sort((a, b) => a.name.localeCompare(b.name))
                                        .map((dept) => (
                                            <DropdownMenuRadioItem key={dept.name} value={dept.name}>
                                                {dept.name}
                                            </DropdownMenuRadioItem>
                                        ))}
                                </DropdownMenuRadioGroup>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    {selectedLocation === 'patriot' && (
                        <div className="flex flex-col gap-2 bg-white/80 p-2 shadow-md">
                            <Button variant={'ghost'} onClick={() => setFloor(1)}>
                                Floor 1
                            </Button>
                            <Button variant={'ghost'} onClick={() => setFloor(2)}>
                                Floor 2
                            </Button>
                            <Button variant={'ghost'} onClick={() => setFloor(3)}>
                                Floor 3
                            </Button>
                        </div>
                    )}
                </div>
                <div className="flex flex-col w-[80%]">
                    <div className="bg-sky-50 flex align-top justify-center text-red-600 text-center items-center text-[24px]">
                        <p>{depLabel}</p>
                        {/* Display the value of selected*/}
                    </div>
                    <div className="flex-grow bg-sky-50 flex items-center justify-center ">
                        {showGoogleMap ? (
                            <MapDisplay
                                origin={currentLocation}
                                address={destination}
                                useUser={uselocation}
                            />
                        ) : selectedLocation === 'patriot' ? (
                            floor === 1 ? (
                                <Map1 parkingID={parkingID} departmentID={departmentID} />
                            ) : floor === 2 ? (
                                <Map2 parkingID={parkingID} departmentID={departmentID} />
                            ) : (
                                <Map3 parkingID={parkingID} departmentID={departmentID} />
                            )
                        ) : (
                            <Map parkingID={parkingID} departmentID={departmentID} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Directory;
