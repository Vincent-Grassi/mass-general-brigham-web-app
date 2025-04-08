import React, {useState} from 'react';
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
import GoogleMapComponent from '@/components/GoogleMapComponent.tsx'


const Directory = () => {
    const [departments, setDepartments] = useState<string[]>([])
    const [label, setLabel] = useState<string>("Pick Location")
    const [depLabel, setDepartmentLabel] = useState<string>("Dep Label")
    const [destination, setDestination] = useState<string>("");
    const handleLocation = (location: string) => {setDepartments(locations[location]);setLabel(location); setDestination(location)}

    const [currentLocation, setCurrentLocation] = useState<google.maps.LatLng>();
    const getLocation = () => {
        navigator.geolocation.getCurrentPosition((position) => {
            console.log(position.coords.latitude, position.coords.longitude);
            setCurrentLocation(new google.maps.LatLng({lat: position.coords.latitude, lng: position.coords.longitude}));
            console.log("currentLocation:", currentLocation);
        })
    }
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

        "20 Patriot Pl, Foxborough MA": [
        ],

        "22 Patriot Pl, Foxborough MA": [
        ]
    }

    return (
        <div>
            <div className="bg-sky-50 flex align-top justify-center text-red-600 text-center items-center text-[24px]">
                <p>{depLabel}</p> {/* Display the value of selected*/}
            </div>
            <div>
                <Button onClick={() => getLocation()}>
                    <p> Use my Location</p>
                </Button>
            </div>
            {/* Overall Container*/}
            <div className="flex min-h-screen p-6 bg-sky-200 gap-6 flex-col">
                {/* Screen Container*/}
                <div className="relative w-[30%] bg-sky-50 flex items-center justify-center">
                    <DropdownMenu>
                        <DropdownMenuTrigger className="w-full">
                            <div className="p-10">{label}</div>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-56">
                            <DropdownMenuLabel>Locations</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuRadioGroup onValueChange={handleLocation}>
                                <DropdownMenuRadioItem value="Chestnut Hill">
                                    Chestnut Hill
                                </DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="20 Patriot Pl, Foxborough MA">
                                    20 Patriot Place
                                </DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="22 Patriot Pl, Foxborough MA">
                                    22 Patriot Place
                                </DropdownMenuRadioItem>
                            </DropdownMenuRadioGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
                <ScrollArea className="w-[30%] bg-sky-50 p-[20px] h-screen overflow-auto">
                    {/* Sidebar*/}
                    <div>
                        {departments.map((dept) => (
                                <div key={dept} className="flex items-center justify-center">
                                    <Button variant="ghost" className="text-sm w-full text-center" onClick={() =>  setDepartmentLabel(dept)}>
                                        {dept} {/* Name on Button*/}
                                    </Button>
                                </div>
                        ))}
                    </div>
                </ScrollArea>
                <GoogleMapComponent startPosition={currentLocation} origin={currentLocation} destination={destination}></GoogleMapComponent>
            </div>
        </div>
    );
};

export default Directory;