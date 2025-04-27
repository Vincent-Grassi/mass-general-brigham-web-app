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

    const [startID, setStartID] = useState<string>('20');
    const [parkingID, setParkingID] = useState<string>('22');
    const [checkInID, setCheckInID] = useState<string>('3');
    const [endFloor, setEndFloor] = useState<string>('1');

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

    const combinedLookup = [
        // Faulkner
        { name: 'Admitting/Registration', building: 'faulkner', id: '3' },
        { name: 'Atrium Café', building: 'faulkner', id: '1' },
        { name: 'Audiology', building: 'faulkner', id: '7' },
        { name: 'Blood Drawing Lab', building: 'faulkner', id: '7' },
        { name: 'Cardiac Rehab', building: 'faulkner', id: '7' },
        { name: 'Emergency Department', building: 'faulkner', id: '9' },
        { name: 'Emergency Entrance', building: 'faulkner', id: '10' },
        { name: 'Endoscopy', building: 'faulkner', id: '16' },
        { name: 'Information', building: 'faulkner', id: '3' },
        { name: 'MRI/CT', building: 'faulkner', id: '5' },
        { name: 'Patient Finances', building: 'faulkner', id: '3' },
        { name: 'Pre-Admittance Screening', building: 'faulkner', id: '14' },
        { name: 'Pulmonary Lab', building: 'faulkner', id: '14' },
        { name: 'Radiology', building: 'faulkner', id: '6' },
        { name: 'Special Testing', building: 'faulkner', id: '7' },
        { name: 'Taiclet Family Center', building: 'faulkner', id: '17' },
        { name: 'Valet Parking', building: 'faulkner', id: '12' },
        { name: 'Vascular Lab', building: 'faulkner', id: '19' },
        { name: 'Dialysis', building: 'faulkner', id: '27' },
        { name: 'Common Health Marketing Philanthropy', building: 'faulkner', id: '34' },
        { name: 'Radiology Admin', building: 'faulkner', id: '32' },

        // Patriot
        { name: 'Nutrition', building: 'patriot', id: '1' },
        { name: 'Pain Management', building: 'patriot', id: '1' },
        { name: 'Physiatry', building: 'patriot', id: '1' },
        { name: 'Electromyography', building: 'patriot', id: '1' },
        { name: 'Pulmonary Function Testing', building: 'patriot', id: '1' },
        { name: 'Day Surgery Center', building: 'patriot', id: '1' },
        { name: 'Sports Medicine Center', building: 'patriot', id: '1' },
        { name: 'Surgical Specialities', building: 'patriot', id: '1' },
        { name: 'Orthopaedics', building: 'patriot', id: '1' },
        { name: 'Rehabilitation Services', building: 'patriot', id: '1' },
        { name: 'Blood Draw/Phlebotomy', building: 'patriot', id: '12' },
        { name: 'Pharmacy', building: 'patriot', id: '13' },
        { name: 'Radiology', building: 'patriot', id: '14' },
        { name: 'Cardiovascular Services', building: 'patriot', id: '5' },
        { name: 'Urology', building: 'patriot', id: '5' },
        { name: 'Urgent Care', building: 'patriot', id: '4' },
        { name: 'Blood Draw/Phlebotomy', building: 'patriot', id: '37' },
        { name: 'Community Room', building: 'patriot', id: '38' },
        { name: 'Primary Care', building: 'patriot', id: '39' },
        { name: 'Allergy/Immunology', building: 'patriot', id: '29' },
        { name: 'Cardiac Arrhythmia', building: 'patriot', id: '29' },
        { name: 'Dermatology', building: 'patriot', id: '29' },
        { name: 'Endocrinology', building: 'patriot', id: '29' },
        { name: 'Gastroenterology', building: 'patriot', id: '29' },
        { name: 'Kidney Medicine', building: 'patriot', id: '29' },
        { name: 'Neurology', building: 'patriot', id: '29' },
        { name: 'Neurosurgery', building: 'patriot', id: '29' },
        { name: 'Ophthalmology', building: 'patriot', id: '29' },
        { name: 'Optometry', building: 'patriot', id: '29' },
        { name: 'Pulmonology', building: 'patriot', id: '29' },
        { name: 'Rheumatology', building: 'patriot', id: '29' },
        { name: 'Vein Care', building: 'patriot', id: '29' },
        { name: 'Womens Health', building: 'patriot', id: '29' },

        // Chestnut
        { name: 'Allergy and Clinical Immunology', building: 'chestnut', id: '3' },
        { name: 'Backup Child Care Center', building: 'chestnut', id: '3' },
        {
            name: 'Brigham Obstetrics and Gynecology Group',
            building: 'chestnut',
            id: 'Brigham Obstetrics and Gynecology Group',
        },
        { name: 'Brigham Physicians Group', building: 'chestnut', id: '3' },
        { name: 'Brigham Psychiatric Specialities', building: 'chestnut', id: '3' },
        { name: 'Center for Pain Medicine', building: 'chestnut', id: '3' },
        { name: "Crohn's and Colitis Center", building: 'chestnut', id: '3' },
        { name: 'Endoscopy Center', building: 'chestnut', id: '3' },
        {
            name: "Gretchen S. and Edward A. Fish Center for Women's Health",
            building: 'chestnut',
            id: '3',
        },
        { name: 'Laboratory', building: 'chestnut', id: 'Laboratory' },
        { name: 'Multi-Speciality Clinic', building: 'chestnut', id: 'Multi-Speciality Clinic' },
        { name: 'Osher Clinical Center for Integrative Health', building: 'chestnut', id: '3' },
        { name: 'Patient Financial Services', building: 'chestnut', id: '3' },
        { name: 'Pharmacy', building: 'chestnut', id: '3' },
        { name: 'Radiology', building: 'chestnut', id: '3' },
        { name: 'Radiology, MRI/CT scan', building: 'chestnut', id: 'Radiology, MRI/CT scan' },
        { name: 'Rehabilitation Services', building: 'chestnut', id: '3' },
    ];

    const handlePath = (location: string) => {
        const depID = combinedLookup.find(
            (e) => e.name === location && e.building === selectedLocation
        );
        if (selectedLocation === 'patriot' && depID) {
            setStartID('1');
            setParkingID('41');
            setCheckInID('3');
            setEndFloor(depID.id);
        }
        if (selectedLocation === 'chestnut' && depID) {
            setFloor(1);

            setStartID('20');
            setParkingID('22');
            setCheckInID('3');
            setEndFloor(depID.id);
        }
        if (selectedLocation === 'faulkner' && depID) {
            setFloor(1);

            setStartID('24');
            setParkingID('29');
            setCheckInID('2');
            setEndFloor(depID.id);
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
                                    stopParams={[startID, parkingID, checkInID, endFloor]}
                                    floor={floor}
                                    building={selectedLocation}
                                />
                            ) : selectedLocation === 'patriot' && floor === 1 ? (
                                <PatriotMap1
                                    stopParams={[startID, parkingID, checkInID, endFloor]}
                                    floor={floor}
                                    building={selectedLocation}
                                />
                            ) : selectedLocation === 'patriot' && floor === 3 ? (
                                <PatriotMap3
                                    stopParams={[startID, parkingID, checkInID, endFloor]}
                                    floor={floor}
                                    building={selectedLocation}
                                />
                            ) : selectedLocation === 'patriot' && floor === 4 ? (
                                <PatriotMap4
                                    stopParams={[startID, parkingID, checkInID, endFloor]}
                                    floor={floor}
                                    building={selectedLocation}
                                />
                            ) : (
                                // default
                                <ChestnutMap1
                                    stopParams={[startID, parkingID, checkInID, endFloor]}
                                    floor={floor}
                                    building={selectedLocation}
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
