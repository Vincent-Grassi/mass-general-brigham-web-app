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
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Check, ChevronsUpDown } from "lucide-react";

// Prop passed onto the form used to set the location, department, room number
interface LocationDepartmentSelectorsProps {
    onChange?: (location: string, department: string, roomNum: string) => void;
}

// Type used to store the department and room number from backend
type DepartmentInfo = {
    physicianGroup: string;
    roomNumber: string;
};

/**
 * Controls for the Location, Department, and room number selections
 * @param onChange event passed onto the form to update the location, department selectors
 * @constructor creates Location selector, Department searchable dropdown, and room number selector
 */
export function LocationDepartmentSelector({ onChange }: LocationDepartmentSelectorsProps) {
    const [locations, setLocations] = useState<string[]>([]);
    const [location, setLocation] = useState<string>('');
    const [departments, setDepartments] = useState<DepartmentInfo[]>([]);
    const [department, setDepartment] = useState<string>('');
    const [roomNum, setRoomNum] = useState<string>('');
    const [roomOptions, setRoomOptions] = useState<string[]>([]);

    // Fetch locations
    useEffect(() => {
        axios
            .get<{ hospital: string }[]>(`${API_ROUTES.DIRECTORY}/locations-json`)
            .then((res) => {
                const distinctLocations = Array.from(
                    new Set(res.data.map((entry) => entry.hospital))
                );
                setLocations(distinctLocations);
            })
            .catch((err) => {
                console.error('Error fetching locations:', err);
                setLocations([]);
            });
    }, []);

    // Fetch departments for selected location
    useEffect(() => {
        if (location) {
            axios
                .get<DepartmentInfo[]>(`${API_ROUTES.DIRECTORY}/by-location-all/${location}`)
                .then((res) => {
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

    return (
        <div className="flex flex-col md:flex-row gap-4 w-full">
            {/* Location Selector */}
            <div className={"flex-1"}>
                <Select value={location} onValueChange={(loc) => {
                    setLocation(loc);
                    setDepartment('');
                    if (onChange) {
                        onChange(loc, '', '');
                    }
                }}>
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
            </div>

            {/* Department Selector */}
            <div className={"flex-2"}>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                            variant="ghost"
                            role="combobox"
                            disabled={!location}
                            className="w-full min-h-0 h-auto whitespace-normal break-words text-left py-2 px-3 border border-gray-300 rounded flex justify-between items-center"
                        >
                            {department || "Select a department"}
                            <ChevronsUpDown className="ml-2 h-4 w-4 opacity-50 shrink-0" />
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
                                            key={dept.physicianGroup}
                                            value={dept.physicianGroup}
                                            onSelect={(currentValue) => {
                                                setDepartment(currentValue);
                                                const selectedDept = departments.find(
                                                    (d) => d.physicianGroup === currentValue
                                                );
                                                // Maps the room numbers to the department
                                                if (selectedDept) {
                                                    const removeNull = selectedDept.roomNumber ?? '';
                                                    const formattedRooms = removeNull
                                                        .split('\n')
                                                        .map(r => r.trim())
                                                        .filter(r => r.length > 0);
                                                    setRoomOptions(formattedRooms);
                                                    setRoomNum(''); // clear previously selected room
                                                    if (onChange) {
                                                        onChange(location, currentValue, '');
                                                    }
                                                }
                                            }}
                                        >
                                            {dept.physicianGroup}
                                            <Check className={cn(
                                                "ml-auto",
                                                department === dept.physicianGroup ? "opacity-100" : "opacity-0"
                                            )} />
                                        </CommandItem>
                                    ))}
                                </CommandGroup>
                            </CommandList>
                        </Command>
                    </PopoverContent>
                </Popover>
            </div>


            {/* Room Number Selector */}
            <div className={"flex-none"}>
                <Select value={roomNum} onValueChange={(num) => {
                    setRoomNum(num);
                    if (onChange) {
                        onChange(location, department, num);
                    }
                }}>
                    <SelectTrigger
                        disabled={!location || !department}
                        className="border border-gray-300 rounded p-2 text-sm bg-white text-left">
                        <SelectValue placeholder="Select a room" />
                    </SelectTrigger>
                    <SelectContent>
                        {roomOptions.map((num, index) => (
                            <SelectItem key={index} value={num}>
                                {num ? (num.charAt(0).toUpperCase() + num.slice(1))  : "None"}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
}
