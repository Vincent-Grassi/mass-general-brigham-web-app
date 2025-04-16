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
import Map from './../components/Map'; // Chestnut
import Map1 from './../components/Map1'; // Partiot 1
import Map2 from './../components/Map2'; // Patriot 3
import Map3 from './../components/Map3'; // Patriot 4
import { MapDisplay } from '@/components/GoogleMapsDIsplay.tsx';
import AutocompleteLocationSearch from '@/components/AutocompleteLocationSearch.tsx';
import LocationDropdown from '@/components/LocationDropdown.tsx';
import { Card, CardContent } from '@/components/ui/card.tsx';
import { IconBike, IconCar, IconTrain, IconWalk } from '@tabler/icons-react';

const Directory = () => {
    const [destination, setDestination] = useState<string>('');
    const [uselocation, setUselocation] = useState<number>(0);
    const [departments, setDepartments] = useState<string[]>([]);
    const [depLabel, setDepartmentLabel] = useState<string>('Dep Label');
    const [selectedLocation, setSelectedLocation] = useState<string>('');
    const [floor, setFloor] = useState<number>(1);
    const [startLocation, setStartLocation] = useState<google.maps.LatLng>();
    const [travelMode, setTravelMode] = useState<string>('DRIVING');
    const apiLibraries: google.maps.Library[] = [
        'places',
        'maps',
        'geocoding',
        'geometry',
        'core',
        'drawing',
    ];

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
    const [endFloor1, setEndFloor1] = useState<string>(1);
    const [endFloor2, setEndFloor2] = useState<string>(1);
    const [endFloor3, setEndFloor3] = useState<string>(1);

    const lookup1 = [
        { name: 'Nutrition', endfloor1: 1, endfloor2: 1, endfloor3: 1 },
        { name: 'Pain Management', endfloor1: 1, endfloor2: 1, endfloor3: 1 },
        { name: 'Physiatry', endfloor1: 1, endfloor2: 1, endfloor3: 1 },
        { name: 'Electromyography', endfloor1: 1, endfloor2: 1, endfloor3: 1 },
        { name: 'Pulmonary Function Testing', endfloor1: 1, endfloor2: 1, endfloor3: 1 },
        { name: 'Day Surgery Center', endfloor1: 1, endfloor2: 1, endfloor3: 1 },
        { name: 'Sports Medicine Center', endfloor1: 1, endfloor2: 1, endfloor3: 1 },
        { name: 'Surgical Specialities', endfloor1: 1, endfloor2: 1, endfloor3: 1 },
        { name: 'Orthopaedics', endfloor1: 1, endfloor2: 1, endfloor3: 1 },
        { name: 'Rehabilitation Services', endfloor1: 1, endfloor2: 1, endfloor3: 1 },
        //Floor 1
        { name: 'Blood Draw/Phlebotomy', endfloor1: 12, endfloor2: 1, endfloor3: 1 },
        { name: 'Pharmacy', endfloor1: 13, endfloor2: 1, endfloor3: 1 },
        { name: 'Radiology', endfloor1: 14, endfloor2: 1, endfloor3: 1 },
        { name: 'Cardiovascular Services', endfloor1: 5, endfloor2: 1, endfloor3: 1 },
        { name: 'Urology', endfloor1: 5, endfloor2: 1, endfloor3: 1 },
        { name: 'Urgent Care', endfloor1: 4, endfloor2: 1, endfloor3: 1 },
        //Floor 4
        { name: 'Blood Draw/Phlebotomy', endfloor1: 7, endfloor2: 1, endfloor3: 8 },
        { name: 'Community Room', endfloor1: 7, endfloor2: 1, endfloor3: 9 },
        { name: 'Primary Care', endfloor1: 7, endfloor2: 1, endfloor3: 10 },
        //Floor 3
        { name: 'Allergy/Immunology', endfloor1: 7, endfloor2: 8, endfloor3: 1 },
        { name: 'Cardiac Arrhythmia', endfloor1: 7, endfloor2: 8, endfloor3: 1 },
        { name: 'Dermatology', endfloor1: 7, endfloor2: 8, endfloor3: 1 },
        { name: 'Endocrinology', endfloor1: 7, endfloor2: 8, endfloor3: 1 },
        { name: 'Gastroenterology', endfloor1: 7, endfloor2: 8, endfloor3: 1 },
        { name: 'Kidney Medicine', endfloor1: 7, endfloor2: 8, endfloor3: 1 },
        { name: 'Neurology', endfloor1: 7, endfloor2: 8, endfloor3: 1 },
        { name: 'Neurosurgery', endfloor1: 7, endfloor2: 8, endfloor3: 1 },
        { name: 'Ophthalmology', endfloor1: 7, endfloor2: 8, endfloor3: 1 },
        { name: 'Optometry', endfloor1: 7, endfloor2: 8, endfloor3: 1 },
        { name: 'Pulmonology', endfloor1: 7, endfloor2: 8, endfloor3: 1 },
        { name: 'Rheumatology', endfloor1: 7, endfloor2: 8, endfloor3: 1 },
        { name: 'Vein Care', endfloor1: 7, endfloor2: 8, endfloor3: 1 },
        { name: 'Womens Health', endfloor1: 7, endfloor2: 8, endfloor3: 1 },
    ];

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
        if (selectedLocation === 'patriot') {
            const depID = lookup1.find((e) => e.name === location);
            if (depID) {
                // setDepartmentID(depID.id);
                // setParkingID(depID.parking);
                setEndFloor1(depID.endfloor1);
                setEndFloor2(depID.endfloor2);
                setEndFloor3(depID.endfloor3);
            }
        }
        if (selectedLocation === 'chestnut') {
            const depID = lookup.find((e) => e.name === location);
            if (depID) {
                setDepartmentID(depID.id);
                setParkingID(depID.parking);
            }
        }
    };

    const dropDownSubmit = (location: string) => {
        setDepartmentLabel(location);
        handlePath(location);
        console.log('Hi, Im trying to go somewhere');
    };

    return (
        <>
            <div className="h-screen">
                <div className="h-screen flex flex-row p-4 gap-4 h-full">
                    <div className="flex flex-col w-[20%]">
                        <div className="pb-2">
                            <Button
                                variant="ghost"
                                className="bg-sky-50 text-sm w-full text-center whitespace-break-spaces"
                                onClick={() => {
                                    toggleMap();
                                    setUselocation(uselocation + 1);
                                }}
                            >
                                <p> Switch View</p>
                            </Button>
                        </div>

                        <AutocompleteLocationSearch setStartLocation={setStartLocation} />

                        <div className="p-4 flex justify-center flex-col">
                            <LocationDropdown
                                onSelect={(value) => {
                                    setSelectedLocation(value);
                                    setDepartmentLabel('');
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
                            <Card>
                                <CardContent className="flex justify-between items-center w-full mt-0">
                                    <div
                                        className={`rounded-full p-3  border-[#033F73] border-2  hover:bg-[#033F73] cursor-pointer hover:brightness-95 transition
                                        ${travelMode === 'WALKING' ? 'bg-[#033F73]' : ''}`}
                                        onClick={() => {
                                            setTravelMode('WALKING');
                                        }}
                                    >
                                        <IconWalk className="h-7 w-7 text-[#F2C063]"></IconWalk>
                                    </div>
                                    <div
                                        className={`rounded-full p-3  border-[#033F73] border-2  hover:bg-[#033F73] cursor-pointer hover:brightness-95 transition
                                        ${travelMode === 'BICYCLING' ? 'bg-[#033F73]' : ''}`}
                                        onClick={() => {
                                            setTravelMode('BICYCLING');
                                        }}
                                    >
                                        <IconBike className="h-7 w-7 text-[#F2C063]"></IconBike>
                                    </div>
                                    <div
                                        className={`rounded-full p-3  border-[#033F73] border-2  hover:bg-[#033F73] cursor-pointer hover:brightness-95 transition
                                        ${travelMode === 'DRIVING' ? 'bg-[#033F73]' : ''}`}
                                        onClick={() => {
                                            setTravelMode('DRIVING');
                                        }}
                                    >
                                        <IconCar className="h-7 w-7 text-[#F2C063]"></IconCar>
                                    </div>
                                    <div
                                        className={`rounded-full p-3  border-[#033F73] border-2  hover:bg-[#033F73] cursor-pointer hover:brightness-95 transition
                                        ${travelMode === 'TRANSIT' ? 'bg-[#033F73]' : ''}`}
                                        onClick={() => {
                                            setTravelMode('TRANSIT');
                                        }}
                                    >
                                        <IconTrain className="h-7 w-7 text-[#F2C063]"></IconTrain>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                    {selectedLocation === 'patriot' && (
                        <div className="flex flex-col gap-2 bg-white/80 p-2 shadow-md">
                            <Button variant={'ghost'} onClick={() => setFloor(1)}>
                                Floor 1
                            </Button>
                            <Button variant={'ghost'} onClick={() => setFloor(2)}>
                                Floor 3
                            </Button>
                            <Button variant={'ghost'} onClick={() => setFloor(3)}>
                                Floor 4
                            </Button>
                        </div>
                    )}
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
                                    useUser={false}
                                    mode={travelMode}
                                />
                            ) : selectedLocation === 'patriot' ? (
                                floor === 1 ? (
                                    <Map1 parkingID={1} departmentID={endFloor1} />
                                ) : floor === 2 ? (
                                    <Map2 parkingID={1} departmentID={endFloor2} />
                                ) : (
                                    <Map3 parkingID={1} departmentID={endFloor3} />
                                )
                            ) : (
                                <Map parkingID={parkingID} departmentID={departmentID} />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Directory;
