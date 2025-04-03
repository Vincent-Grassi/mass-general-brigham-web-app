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


const Directory = () => {
    const [departments, setDepartments] = useState<string[]>([])
    const [label, setLabel] = useState<string>("Pick Location")
    const handleLocation = (location: string) => {setDepartments(locations[location]);setLabel(location)}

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

    return (
        <div>
            {' '}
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
                <ScrollArea className="w-[30%] bg-sky-50 p-[20px] h-screen overflow-auto">
                    {' '}
                    {/* Sidebar*/}
                    <div>
                        {departments.map((dept) => (
                            <>
                                <div key={dept} className="flex items-center justify-center">
                                    <Button variant="ghost" className="text-sm w-full text-center">
                                        {' '}
                                        {/* Set selected to Place*/}
                                        {dept} {/* Name on Button*/}
                                    </Button>{' '}
                                    {/* Button*/}
                                </div>
                            </>
                        ))}
                    </div>
                </ScrollArea>
            </div>
            <div className="flex-[1] flex justify-center text-sky-500/35 text-center items-center text-[24px]">
                <p></p> {/* Display the value of selected*/}
            </div>
        </div>
    );
};

export default Directory;