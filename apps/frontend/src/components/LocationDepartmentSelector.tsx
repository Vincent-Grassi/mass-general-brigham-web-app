import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import { Check, ChevronsUpDown } from "lucide-react"

interface LocationDepartmentSelectorsProps {
    onChange?: (location: string, department: string) => void;
}

type DirectoryRecord = {
    id: number;
    physicianGroup: string;
    services: string;
    floor: string;
    roomNumber: string;
    telephone: string;
    address: string;
    hospital: string;
};

export function LocationDepartmentSelector({ onChange }: LocationDepartmentSelectorsProps) {
    const [locations, setLocations] = useState<string[]>([]);
    const [location, setLocation] = useState<string>('');
    const [departments, setDepartments] = useState<string[]>([]);
    const [department, setDepartment] = useState<string>('');

    // Fetch locations using the locations-json route.
    useEffect(() => {
        axios
            .get<DirectoryRecord[]>(`${API_ROUTES.DIRECTORY}/locations-json`)
            .then((res) => {
                console.log('Fetched locations:', res.data);
                const records = res.data;
                const distinctLocations = Array.from(
                    new Set(records.map((entry) => entry.hospital))
                );
                setLocations(distinctLocations);
            })
            .catch((err) => {
                console.error('Error fetching directory records:', err);
                setLocations([]);
            });
    }, []);

    // Fetch departments (physicianGroup) for the selected location.
    useEffect(() => {
        if (location) {
            axios
                .get<string[]>(`${API_ROUTES.DIRECTORY}/by-location/${location}`)
                .then((res) => {
                    console.log('Fetched departments for', location, ':', res.data);
                    setDepartments(res.data);
                    setDepartment('');
                })
                .catch((err) => {
                    console.error('Error fetching departments:', err);
                    setDepartments([]);
                });
        } else {
            setDepartments([]);
            setDepartment('');
        }
    }, [location]);

    // Notify parent when selection changes.
    useEffect(() => {
        if (onChange) onChange(location, department);
    }, [location, department, onChange]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            {/* Location Selector */}
            <Select value={location} onValueChange={setLocation}>
                <SelectTrigger className="border border-gray-300 rounded p-2">
                    <SelectValue placeholder="Select a location" />
                </SelectTrigger>
                <SelectContent>
                    {locations.map((loc, index) => (
                        <SelectItem key={index} value={loc}>
                            {loc.charAt(0).toUpperCase() + loc.slice(1)}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

            {/* Department Selector */}
            <Popover>
                <PopoverTrigger asChild>
                    <Button
                        variant="ghost"
                        role="combobox"
                        disabled={!location}
                        className="w-full h-10 justify-between border border-gray-300 rounded px-3 py-2 text-sm"
                    >
                        {department || "Select a department"}
                        <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[300px] p-0">
                    <Command>
                        <CommandInput placeholder="Search department..." />
                        <CommandList>
                            <CommandEmpty>No department found.</CommandEmpty>
                            <CommandGroup>
                                {departments.map((dept) => (
                                    <CommandItem
                                        key={dept}
                                        value={dept}
                                        onSelect={(currentValue) => {
                                            setDepartment(currentValue);
                                        }}
                                    >
                                        {dept}
                                        <Check className={cn(
                                            "ml-auto",
                                            department === dept ? "opacity-100" : "opacity-0"
                                        )} />
                                    </CommandItem>
                                ))}
                            </CommandGroup>
                        </CommandList>
                    </Command>
                </PopoverContent>
            </Popover>
        </div>
    );
}
