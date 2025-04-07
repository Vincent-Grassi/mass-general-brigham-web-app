import React, {useState, useEffect} from 'react';
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Map from './../components/Map';

const Directory = () => {
    const [departments, setDepartments] = useState<string[]>([])
    const [destinationCoords, setDestinationCoords] = useState<[number,number]>()
    const [label, setLabel] = useState<string>("Pick Location")
    const [depLabel, setDepartmentLabel] = useState<string>("Dep Label")

    const handleLocation = (location: string) => {setDepartments(locations[location]);setLabel(location)}

    // end location
    const handleDestination = (destination: string) => {setDestinationCoords(chestnutDestinations[destination])}


    // three main points: current location, nearest parking lot (based on Department), department
    const [currentLocation, setCurrentLocation] = useState<[number, number]>()
    // useEffect(() => {
    //     navigator.geolocation.getCurrentPosition((position) => {
    //         console.log(position.coords.latitude, position.coords.longitude);
    //         setCurrentLocation([position.coords.latitude, position.coords.longitude]);
    //         console.log("CurrentLocation:", currentLocation);
    //     });
    // }, []);

    // start location
    const getLocation = () => {
        navigator.geolocation.getCurrentPosition((position) => {
            console.log(position.coords.latitude, position.coords.longitude);
            setCurrentLocation([position.coords.latitude, position.coords.longitude]);
            console.log("CurrentLocation:", currentLocation);
        });
    };

    const locations: { [key: string]: string[] } = {
        "Chestnut Hill": [
            "Allergy and Clinical Immunology",
            "Backup Child Care Center",
            "Brigham Obstetrics and Gynecology Group",
            "Brigham Physicians Group",
            "Brigham Psychiatric Specialities",
            "Center for Pain Medicine",
            "Crohn's and Colitis Center",
            "Endoscopy Center",
            "Gretchen S. and Edward A. Fish Center for Women's Health",
            "Laboratory",
            "Multi-Speciality Clinic",
            "Osher Clinical Center for Integrative Health",
            "Patient Financial Services",
            "Pharmacy",
            "Radiology",
            "Radiology, MRI/CT scan",
            "Rehabilitation Services"
        ],

        "20 Patriot Place": [
        ],

        "22 Patriot Place": [
        ]
    }

    const chestnutDestinations: { [key: string]: [number, number] } = {
        "Allergy and Clinical Immunology": [42.3259543, -71.1494254],
        "Backup Child Care Center": [42.3259543, -71.1494254],
        "Brigham Obstetrics and Gynecology Group": [42.3259543, -71.1494254],
        "Brigham Physicians Group": [42.3259543, -71.1494254],
        "Brigham Psychiatric Specialities": [42.3259543, -71.1494254],
        "Center for Pain Medicine": [42.3259543, -71.1494254],
        "Crohn's and Colitis Center": [42.3259543, -71.1494254],
        "Endoscopy Center": [42.3259543, -71.1494254],
        "Gretchen S. and Edward A. Fish Center for Women's Health": [42.3259543, -71.1494254],
        "Laboratory": [42.3259543, -71.1494254],
        "Multi-Speciality Clinic": [42.3259543, -71.1494254],
        "Osher Clinical Center for Integrative Health": [42.3259543, -71.1494254],
        "Patient Financial Services": [42.3259543, -71.1494254],
        "Pharmacy": [42.3259543, -71.1494254],
        "Radiology": [42.3259543, -71.1494254],
        "Radiology, MRI/CT scan": [42.3259543, -71.1494254],
        "Rehabilitation Services": [42.3259543, -71.1494254]
        }

    return (
        <div className="h-screen flex flex-row p-4 gap-4 h-full">

            <div className="flex flex-col w-[20%]">
                <div className="pb-2">
                    <Button variant="ghost" className="bg-sky-50 text-sm w-full text-center whitespace-break-spaces" onClick={()=> getLocation()}>
                        <p> Use My Location </p>
                    </Button>
                </div>
                <div className="bg-sky-50 p-4 flex justify-center">
                    <DropdownMenu>
                        <DropdownMenuTrigger className="w-full">
                            <div className="p-5">
                                <p>{label}</p>
                            </div>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-full">
                            <DropdownMenuLabel>Locations</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuRadioGroup onValueChange={handleLocation}>
                                <DropdownMenuRadioItem value="Chestnut Hill">
                                    Chestnut Hill
                                </DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="20 Patriot Place">
                                    20 Patriot Place
                                </DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="22 Patriot Place">
                                    22 Patriot Place
                                </DropdownMenuRadioItem>
                            </DropdownMenuRadioGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
                <ScrollArea className="bg-sky-50 p-4 flex justify-center h-screen overflow-auto mt-3">
                    {/* Sidebar*/}
                    <div>
                        {departments.map((dept) => (
                            <div key={dept} className="flex items-center justify-center w-full py-1">
                                <Button variant="ghost" className="text-sm w-full text-center whitespace-break-spaces" onClick={() =>  {setDepartmentLabel(dept); handleDestination(dept)}}>
                                    {dept} {/* Name on Button*/}
                                </Button>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </div>

            <div className="flex flex-col w-[80%]">
                <div className="bg-sky-50 flex align-top justify-center text-center items-center text-[24px] mb-4 p-4">
                    <p>{depLabel}</p> {/* Display the value of selected*/}
                    {/*<p>{destinationCoords ? destinationCoords[0] : 'No coordinates yet'}</p>*/}
                </div>
                <div className="flex-grow bg-sky-50 flex items-center justify-center ">
                    {/* If currentLocation is underdefined or not defined, set to default*/}
                    <Map path={[ currentLocation ?? [0, 0], destinationCoords ?? [42, -71]]}/>
                </div>
            </div>`

        </div>
    );
};

export default Directory;