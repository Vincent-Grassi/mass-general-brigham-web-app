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
import { mapConfigs } from '@/components/Maps/MapEditConfig';
import MapContainer from '@/components/Maps/MapContainer';
import { MapDisplay } from '@/components/GoogleMapsDisplay';
import AutocompleteLocationSearch from '@/components/AutocompleteLocationSearch';
import LocationDropdown from '@/components/LocationDropdown';
import { IconBike, IconCar, IconTrain, IconWalk } from '@tabler/icons-react';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import Directions from '@/components/Directions';
import { GoogleDirectionContext, PathContext, PointContext } from '@/components/contexts/context';
import { path } from '@/components/contexts/context.type';
import { getDepartmentOfBuilding } from '@/components/backend/graph.ts';
import { printElement } from 'common/src/printElement.ts';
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
    const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);

    function speech(text: string) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'en-us';
        speechSynthesis.cancel();
        speechSynthesis.speak(utterance);
    }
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
            // console.log(location, data);
            // console.log(full);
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

    const handlePath = async (location: string) => {
        // const depID = combinedLookup.find(
        //     (e) => e.name === location && e.building === selectedLocation
        // );
        const node = await getDepartmentOfBuilding(selectedLocation, location);
        const depID = node.id;

        if (selectedLocation === 'patriot' && depID) {
            setStartID('1');
            setParkingID('41');
            setCheckInID('3');
            setEndFloor(depID);
        }
        if (selectedLocation === 'chestnut' && depID) {
            setFloor(1);

            setStartID('20');
            setParkingID('22');
            setCheckInID('3');
            setEndFloor(depID);
        }
        if (selectedLocation === 'faulkner' && depID) {
            setFloor(1);

            setStartID('24');
            setParkingID('29');
            setCheckInID('2');
            setEndFloor(depID);
        }
        if (selectedLocation === 'main' && depID) {
            setFloor(1);

            setStartID('1');
            setParkingID('4');
            setCheckInID('58');
            setEndFloor(depID);
        }
    };

    const dropDownSubmit = (location: string) => {
        setDepartmentLabel(location);
        handlePath(location);
        console.log('Hi, Im trying to go somewhere');
    };

    const printDirections = () => {
        printElement('directionsPanel');
    };

    const [step, setStep] = useState(0);
    useEffect(() => {
        setStep(0);
    }, [directions]);

    const [currentPath, setPath] = useState<path | null>(null);
    const [point, setPoint] = useState<[number, number] | null>(null);
    return (
        <PathContext.Provider value={{ currentPath, setPath }}>
            <PointContext.Provider value={{ point, setPoint }}>
                <GoogleDirectionContext.Provider value={{ directions, setDirections }}>
                    <div className="flex flex-row">
                        <Card className="rounded-none  w-[400px]">
                            <CardContent className="flex flex-col w-full">
                                <AutocompleteLocationSearch setStartLocation={setStartLocation} />

                                <div className="p-4 flex justify-center flex-col">
                                    <div className="pb-2 flex flex-col w-full">
                                        <LocationDropdown
                                            onSelect={(value) => {
                                                setSelectedLocation(value);
                                                setDepartmentLabel('Select Department');

                                                // so prev paths are drawn on new maps
                                                setFloor(1);
                                                setStartID('');
                                                setParkingID('');
                                                setCheckInID('');
                                                setEndFloor('');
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
                                                    <DropdownMenuLabel>
                                                        Departments
                                                    </DropdownMenuLabel>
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

                                    <Card className="border-3 border-accent mt-2 mb-5 pb-3 pt-3">
                                        <CardContent className="flex justify-between items-center w-full space-x-2">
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
                                            <Card className="border-3 pb-0 border-accent bg-primary">
                                                <CardContent className="flex flex-col t-0 p-0">
                                                    <h2 className="text-lg text-card align-left px-6">
                                                        Directions
                                                    </h2>
                                                    <br />
                                                    <span className="block w-full h-[3px] bg-accent align-center"></span>
                                                    <ScrollArea className="h-[230px] w-full bg-card">
                                                        <div
                                                            id="directionsPanel"
                                                            className=""
                                                        ></div>
                                                    </ScrollArea>
                                                    <div className="flex flex-row items-center justify-between pt-3 text-white">
                                                        {directions &&
                                                            directions.routes[0] &&
                                                            directions.routes[0].legs[0] && (
                                                                <>
                                                                    <Button
                                                                        disabled={step - 1 < 0}
                                                                        className="bg-accent disabled:bg-gray disabled:cursor-not-allowed"
                                                                        onClick={() => {
                                                                            speech(
                                                                                directions.routes[0].legs[0].steps[
                                                                                    step - 1
                                                                                ].instructions.replace(
                                                                                    /<[^>]+>/g,
                                                                                    ''
                                                                                ) +
                                                                                    ' for ' +
                                                                                    directions
                                                                                        .routes[0]
                                                                                        .legs[0]
                                                                                        .steps[
                                                                                        step - 1
                                                                                    ].distance.text
                                                                            );
                                                                            setStep(step - 1);
                                                                        }}
                                                                    >
                                                                        Back
                                                                    </Button>
                                                                    <div>
                                                                        {`${step + 1} / ${directions.routes[0].legs[0].steps.length}`}
                                                                    </div>
                                                                    <Button
                                                                        disabled={
                                                                            step + 1 >=
                                                                            directions.routes[0]
                                                                                .legs[0].steps
                                                                                .length
                                                                        }
                                                                        className="bg-accent disabled:bg-gray  disabled:cursor-not-allowed"
                                                                        onClick={() => {
                                                                            speech(
                                                                                directions.routes[0].legs[0].steps[
                                                                                    step + 1
                                                                                ].instructions.replace(
                                                                                    /<[^>]+>/g,
                                                                                    ''
                                                                                ) +
                                                                                    ' for ' +
                                                                                    directions
                                                                                        .routes[0]
                                                                                        .legs[0]
                                                                                        .steps[
                                                                                        step + 1
                                                                                    ].distance.text
                                                                            );
                                                                            setStep(step + 1);
                                                                        }}
                                                                    >
                                                                        Next
                                                                    </Button>
                                                                </>
                                                            )}
                                                    </div>

                                                    <Button onClick={printDirections}>Print</Button>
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
                                    <div className="px-6 mt-2 rounded-xl border-accent border-3 bg-primary flex items-center space-x-5 py-5">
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
                        {selectedLocation === 'main' && (
                            <div className="absolute top-50 right-5 flex flex-col gap-2 shadow-md p-2 z-10">
                                <Button onClick={() => setFloor(1)}>Floor 1</Button>
                                <Button onClick={() => setFloor(2)}>Floor 2</Button>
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
                                ) : selectedLocation && mapConfigs[selectedLocation]?.[floor] ? (
                                    <MapContainer
                                        overlayImage={
                                            mapConfigs[selectedLocation][floor].overlayImage
                                        }
                                        center={mapConfigs[selectedLocation][floor].center}
                                        bounds={mapConfigs[selectedLocation][floor].bounds}
                                        pathParams={[startID, parkingID, checkInID, endFloor]}
                                        floor={floor}
                                        building={selectedLocation}
                                    />
                                ) : (
                                    <div>Waiting for more info...</div>
                                )}
                            </div>
                        </div>
                    </div>
                </GoogleDirectionContext.Provider>
            </PointContext.Provider>
        </PathContext.Provider>
    );
};

export default Directory;
