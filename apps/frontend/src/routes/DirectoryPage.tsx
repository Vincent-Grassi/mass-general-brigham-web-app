/*
import React from 'react'
import DirectoryComponent from "@/components/DirectoryComponent.tsx";
import EmployeeComponent from "../components/EmployeeComponent.tsx";
import AssignedComponent from "../components/AssignedComponent.tsx";

const DirectoryPage = () => {
    return(
        <div className="p-10">
            <h1>Hello Directory</h1>
            <DirectoryComponent></DirectoryComponent>
        </div>
    );
};

export default DirectoryPage;

 */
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
    const [depLabel, setDepartmentLabel] = useState<string>("Dep Label")
    const handleLocation = async (location: string) => {
        try {
            const response = await fetch(`/api/directory/by-location/${encodeURIComponent(location)}`);
            if (!response.ok) throw new Error("Failed to fetch departments");

            const data = await response.json();
            setDepartments(data);
            setLabel(location);
        } catch (err) {
            console.error(err);
            setDepartments([]);
            setLabel(location);
        }
    };

    const locations: { [key: string]: string[] } = {
        "Chestnut Hill": [

        ],

        "Patriot Place": [
        ],

        "Main Campus": [
        ],

        "Faulkner":[

        ]
    }

    return (
        <div>
            <div className="bg-sky-50 flex align-top justify-center text-red-600 text-center items-center text-[24px]">
                <p>{depLabel}</p> {/* Display the value of selected*/}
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
                                <DropdownMenuRadioItem value="Main Campus">
                                    Main Campus
                                </DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="Patriot Place">
                                    Patriot Place
                                </DropdownMenuRadioItem>
                                <DropdownMenuRadioItem value="Faulkner">
                                    Faulkner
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
            </div>
        </div>
    );
};

export default Directory;