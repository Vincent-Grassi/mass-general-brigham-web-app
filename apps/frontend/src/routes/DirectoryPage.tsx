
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
        } catch (err) {
            console.error(err);
            setDepartments([]);
        }
    };

    const locationOptions = [
        {label: "Chestnut Hill", value: "chestnut"},
        {label: "Patriot Place", value: "patriot"},
        {label: "Main Campus", value: "main"},
        {label: "Faulkner", value: "faulkner"},
    ]

    return (
        <div>
            <div className="bg-sky-50 flex align-top justify-center text-red-600 text-center items-center text-[24px]">
                <p>{depLabel}</p> {/* Display the selected department */}
            </div>

            {/* Overall Container */}
            <div className="flex min-h-screen p-6 bg-sky-200 gap-6 flex-col">
                {/* Dropdown Container */}
                <div className="relative w-[30%] bg-sky-50 flex items-center justify-center">
                    <DropdownMenu>
                        <DropdownMenuTrigger className="w-full">
                            <div className="p-10">{label}</div>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-56">
                            <DropdownMenuLabel>Locations</DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuRadioGroup
                                onValueChange={(val) => {
                                    const selected = locationOptions.find(loc => loc.value === val);
                                    if (selected) {
                                        setLabel(selected.label);
                                        handleLocation(selected.value);
                                    }
                                }}
                            >
                                {locationOptions.map((loc) => (
                                    <DropdownMenuRadioItem key={loc.value} value={loc.value}>
                                        {loc.label}
                                    </DropdownMenuRadioItem>
                                ))}
                            </DropdownMenuRadioGroup>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>

                {/* Department Sidebar */}
                <ScrollArea className="w-[30%] bg-sky-50 p-[20px] h-screen overflow-auto">
                    <div>
                        {departments.map((dept) => (
                            <div key={dept} className="flex items-center justify-center">
                                <Button
                                    variant="ghost"
                                    className="text-sm w-full text-center"
                                    onClick={() => setDepartmentLabel(dept)}
                                >
                                    {dept}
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