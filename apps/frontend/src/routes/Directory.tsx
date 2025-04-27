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
import ChestnutMap1 from '@/components/Maps/ChestnutMap1'; // Chestnut
import PatriotMap1 from '@/components/Maps/PatriotMap1'; // Partiot 1
import PatriotMap3 from '@/components/Maps/PatriotMap3'; // Patriot 3
import PatriotMap4 from '@/components/Maps/PatriotMap4'; // Patriot 4
import FaulknerMap1 from '@/components/Maps/FaulknerMap1'; // Faulkner
import { MapDisplay } from '@/components/GoogleMapsDisplay';
import AutocompleteLocationSearch from '@/components/AutocompleteLocationSearch';
import LocationDropdown from '@/components/LocationDropdown';
import { IconBike, IconCar, IconTrain, IconWalk } from '@tabler/icons-react';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import Directions from '@/components/Directions';
import { PathContext, PointContext } from '@/components/contexts/context';
import { path } from '@/components/contexts/context.type';
const Directory = () => {
    const [destination, setDestination] = useState<string>('');
    const [uselocation, setUselocation] = useState<number>(0);
    const [departments, setDepartments] = useState<string[]>([]);
    const [depLabel, setDepartmentLabel] = useState<string>('Please select a Location');
    const [selectedLocation, setSelectedLocation] = useState<string>('');
    const [floor, setFloor] = useState<number>(1);
    const [startLocation, setStartLocation] = useState<google.maps.LatLng>();
    const [travelMode, setTravelMode] = useState<string>('DRIVING');
    const [departmentID, setDepartmentID] = useState<string>('3');
    const [parkingID, setParkingID] = useState<string>('22');
    const [endFloor1, setEndFloor1] = useState<string>('1');
    const [endFloor2, setEndFloor2] = useState<string>('22');
    const [endFloor3, setEndFloor3] = useState<string>('1');
    const [departmentFID, setDepartmentFID] = useState<string>('1');
    const [parkingFID, setParkingFID] = useState<string>('29');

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

    const lookup3 = [
        { name: 'Admitting/Registration', id: '3', parking: '29' },
        { name: 'Atrium Café', id: '1', parking: '29' },
        { name: 'Audiology', id: '7', parking: '29' },
        { name: 'Blood Drawing Lab', id: '7', parking: '29' },
        { name: 'Cardiac Rehab', id: '7', parking: '29' },
        { name: 'Emergency Department', id: '9', parking: '29' },
        { name: 'Emergency Entrance', id: '10', parking: '29' },
        { name: 'GI Endoscopy', id: '16', parking: '29' },
        { name: 'Information', id: '3', parking: '29' },
        { name: 'MRI/CT', id: '5', parking: '29' },
        { name: 'Patient Finances', id: '3', parking: '29' },
        { name: 'Pre-Admittance Screening', id: '14', parking: '29' },
        { name: 'Pulmonary Lab', id: '14', parking: '29' },
        { name: 'Radiology', id: '6', parking: '29' },
        { name: 'Special Testing', id: '7', parking: '29' },
        { name: 'Taiclet Family Center', id: '17', parking: '29' },
        { name: 'Valet Parking', id: '12', parking: '29' },
        { name: 'Vascular Lab', id: '19', parking: '29' },
        { name: 'Dialysis Clinic', id: '27', parking: '29' },
        { name: 'Common Health Marketing Philanthropy', id: '34', parking: '29' },
        { name: 'Radiology Admin', id: '32', parking: '29' },
    ];

    const lookup1 = [
        { name: 'Nutrition', endfloor1: '1', endfloor2: '22', endfloor3: '30' },
        { name: 'Pain Management', endfloor1: '1', endfloor2: '22', endfloor3: '30' },
        { name: 'Physiatry', endfloor1: '1', endfloor2: '22', endfloor3: '30' },
        { name: 'Electromyography', endfloor1: '1', endfloor2: '22', endfloor3: '30' },
        { name: 'Pulmonary Function Testing', endfloor1: '22', endfloor2: '1', endfloor3: '30' },
        { name: 'Day Surgery Center', endfloor1: '1', endfloor2: '22', endfloor3: '30' },
        { name: 'Sports Medicine Center', endfloor1: '1', endfloor2: '22', endfloor3: '30' },
        { name: 'Surgical Specialities', endfloor1: '1', endfloor2: '22', endfloor3: '30' },
        { name: 'Orthopaedics', endfloor1: '1', endfloor2: '22', endfloor3: '30' },
        { name: 'Rehabilitation Services', endfloor1: '1', endfloor2: '22', endfloor3: '30' },
        { name: 'Blood Draw/Phlebotomy', endfloor1: '12', endfloor2: '22', endfloor3: '30' },
        { name: 'Pharmacy', endfloor1: '13', endfloor2: '1', endfloor3: '22' },
        { name: 'Radiology', endfloor1: '14', endfloor2: '1', endfloor3: '22' },
        { name: 'Cardiovascular Services', endfloor1: '5', endfloor2: '22', endfloor3: '30' },
        { name: 'Urology', endfloor1: '5', endfloor2: '22', endfloor3: '1' },
        { name: 'Urgent Care', endfloor1: '4', endfloor2: '22', endfloor3: '1' },
        { name: 'Blood Draw/Phlebotomy', endfloor1: '7', endfloor2: '22', endfloor3: '37' },
        { name: 'Community Room', endfloor1: '7', endfloor2: '22', endfloor3: '38' },
        { name: 'Primary Care', endfloor1: '7', endfloor2: '22', endfloor3: '39' },
        { name: 'Allergy/Immunology', endfloor1: '7', endfloor2: '29', endfloor3: '30' },
        { name: 'Cardiac Arrhythmia', endfloor1: '7', endfloor2: '29', endfloor3: '30' },
        { name: 'Dermatology', endfloor1: '7', endfloor2: '29', endfloor3: '30' },
        { name: 'Endocrinology', endfloor1: '7', endfloor2: '29', endfloor3: '30' },
        { name: 'Gastroenterology', endfloor1: '7', endfloor2: '29', endfloor3: '30' },
        { name: 'Kidney Medicine', endfloor1: '7', endfloor2: '29', endfloor3: '30' },
        { name: 'Neurology', endfloor1: '7', endfloor2: '29', endfloor3: '30' },
        { name: 'Neurosurgery', endfloor1: '7', endfloor2: '29', endfloor3: '30' },
        { name: 'Ophthalmology', endfloor1: '7', endfloor2: '29', endfloor3: '30' },
        { name: 'Optometry', endfloor1: '7', endfloor2: '29', endfloor3: '30' },
        { name: 'Pulmonology', endfloor1: '7', endfloor2: '29', endfloor3: '30' },
        { name: 'Rheumatology', endfloor1: '7', endfloor2: '29', endfloor3: '30' },
        { name: 'Vein Care', endfloor1: '21', endfloor2: '29', endfloor3: '30' },
        { name: 'Womens Health', endfloor1: '7', endfloor2: '29', endfloor3: '30' },
    ];

    const lookup = [
        { name: 'Allergy and Clinical Immunology', id: '3', parking: '22' },
        { name: 'Backup Child Care Center', id: '3', parking: '22' },
        {
            name: 'Brigham Obstetrics and Gynecology Group',
            id: 'Brigham Obstetrics and Gynecology Group',
            parking: '22',
        },
        { name: 'Brigham Physicians Group', id: '3', parking: '22' },
        { name: 'Brigham Psychiatric Specialities', id: '3', parking: '22' },
        { name: 'Center for Pain Medicine', id: '3', parking: '22' },
        { name: "Crohn's and Colitis Center", id: '3', parking: '22' },
        { name: 'Endoscopy Center', id: '3', parking: '22' },
        {
            name: "Gretchen S. and Edward A. Fish Center for Women's Health",
            id: '3',
            parking: '22',
        },
        { name: 'Laboratory', id: 'Laboratory', parking: '22' },
        { name: 'Multi-Speciality Clinic', id: 'Multi-Speciality Clinic', parking: '22' },
        { name: 'Osher Clinical Center for Integrative Health', id: '3', parking: '22' },
        { name: 'Patient Financial Services', id: '3', parking: '22' },
        { name: 'Pharmacy', id: '3', parking: '22' },
        { name: 'Radiology', id: '3', parking: '22' },
        { name: 'Radiology, MRI/CT scan', id: 'Radiology, MRI/CT scan', parking: '22' },
        { name: 'Rehabilitation Services', id: '3', parking: '22' },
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
        if (selectedLocation === 'faulkner') {
            const depID = lookup3.find((e) => e.name === location);
            console.log('HIIII IM IN FAULKNER', depID);
            if (depID) {
                setDepartmentFID(depID.id);
                setParkingFID(depID.parking);
            }
        }
    };

    const dropDownSubmit = (location: string) => {
        setDepartmentLabel(location);
        handlePath(location);
        console.log('Hi, Im trying to go somewhere');
    };

    const [currentPath, setPath] = useState<path | null>(null);
    const [point, setPoint] = useState<[number, number] | null>(null);

    return (
        <PathContext.Provider value={{ currentPath, setPath }}>
            <PointContext.Provider value={{ point, setPoint }}>
                <div className="flex flex-row">
                    <Card className="rounded-none">
                        <CardContent className="flex flex-col w-full">
                            <div className="px-6 bg-primary border-[3px] border-accent rounded-lg flex items-center space-x-5 py-5">
                                <Switch
                                    className="scale-150 border-[1px] border-secondary"
                                    onCheckedChange={() => {
                                        toggleMap();
                                        setUselocation(uselocation + 1);
                                    }}
                                    id="toggle-map"
                                />
                                <Label className="text-lg text-white" htmlFor="toggle-map">
                                    Switch to Hospital View
                                </Label>
                            </div>
                            <div className="py-2" />

                            <AutocompleteLocationSearch setStartLocation={setStartLocation} />

                            <div className="p-4 flex justify-center flex-col">
                                <div className="pb-2 flex flex-col w-full">
                                    <LocationDropdown
                                        onSelect={(value) => {
                                            setSelectedLocation(value);
                                            setDepartmentLabel('Select Department');
                                        }}
                                    />
                                </div>
                                {depLabel !== 'Please select a Location' ? ( //checking if a location has been selected before showing dept button
                                    <div className="pb-2 flex flex-col w-full">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger className="bg-primary shadow-sm text-white border-[3px] border-accent hover:bg-accent hover:text-black rounded-lg">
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
                                                        <DropdownMenuRadioItem
                                                            key={dept}
                                                            value={dept}
                                                        >
                                                            {dept}
                                                        </DropdownMenuRadioItem>
                                                    ))}
                                                </DropdownMenuRadioGroup>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </div>
                                ) : (
                                    <></>
                                )}

                                <Card className="border-3 border-accent mt-2 pb-3 pt-3">
                                    <CardContent className="flex justify-between items-center w-full">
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
                                <div className="pt-4">
                                    {showGoogleMap ? (
                                        <Card className="border-3 border-accent bg-primary">
                                            <CardContent className="flex flex-col w-[280px] t-0 p-0">
                                                <h2 className="text-lg text-card align-left px-6">
                                                    Directions
                                                </h2>
                                                <br />
                                                <span className="block w-full h-[3px] bg-accent align-center"></span>
                                                <ScrollArea className="h-[230px] w-full bg-card">
                                                    <div id="directionsPanel" className=""></div>
                                                </ScrollArea>
                                            </CardContent>
                                        </Card>
                                    ) : selectedLocation === 'patriot' ? (
                                        floor === 1 ? (
                                            <Directions />
                                        ) : floor === 2 ? (
                                            <Directions />
                                        ) : (
                                            <Directions />
                                        )
                                    ) : (
                                        <Directions />
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {selectedLocation === 'patriot' && (
                        <div className="absolute top-50 right-5 flex flex-col gap-2 shadow-md p-2 z-10">
                            <Button onClick={() => setFloor(1)}>Floor 1</Button>
                            <Button onClick={() => setFloor(3)}>Floor 3</Button>
                            <Button onClick={() => setFloor(4)}>Floor 4</Button>
                        </div>
                    )}
                    <div className="h-screen flex flex-col w-full rounded-lg">
                        <div className="bg-[#033F73] flex align-top justify-center text-white text-center items-center text-[24px]">
                            <p>{depLabel}</p>
                            {/* Display the value of selected*/}
                        </div>
                        <div className="flex-grow flex items-center justify-center ">
                            {showGoogleMap ? (
                                <MapDisplay
                                    origin={startLocation}
                                    address={destination}
                                    useUser={false}
                                    mode={travelMode}
                                />
                            ) : selectedLocation === 'faulkner' ? (
                                <FaulknerMap1
                                    parkingID={parkingFID}
                                    departmentID={departmentFID}
                                    floor={1}
                                    building={'faulkner'}
                                />
                            ) : selectedLocation === 'patriot' && floor === 1 ? (
                                <PatriotMap1
                                    parkingID={'1'}
                                    departmentID={endFloor1}
                                    floor={floor}
                                    building={'patriot'}
                                />
                            ) : selectedLocation === 'patriot' && floor === 3 ? (
                                <PatriotMap3
                                    // 22 for sky bridge, 27 for 20 ele
                                    parkingID={'22'}
                                    departmentID={endFloor2}
                                    floor={floor}
                                    building={'patriot'}
                                />
                            ) : selectedLocation === 'patriot' && floor === 4 ? (
                                <PatriotMap4
                                    parkingID={'30'}
                                    departmentID={endFloor3}
                                    floor={floor}
                                    building={'patriot'}
                                />
                            ) : (
                                // default
                                <ChestnutMap1
                                    parkingID={parkingID}
                                    departmentID={departmentID}
                                    floor={1}
                                    building={'chestnut'}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </PointContext.Provider>
        </PathContext.Provider>
    );
};

export default Directory;
