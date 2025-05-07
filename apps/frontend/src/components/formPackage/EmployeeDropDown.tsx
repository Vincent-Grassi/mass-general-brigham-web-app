"use client";

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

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
import { useEffect, useState } from "react";
import { Employee } from "@/components/formPackage/FormInterfaces.ts";
import { API_ROUTES } from "common/src/constants.ts";
import axios from "axios";

interface EmployeeDropDownProps {
    value: string | null; // assigneeID
    onChange?: (employeeID: string | null) => void; // OnChange storing employeeID
}

/**
 * When pressed shows a searchable dropdown of employees used in the form
 * @param value employeeID of the person assigned
 * @param onChange stores the data based on the event for the form to use
 * @constructor EmployeeDropDownProps to create the data passed to the form
 */
export function EmployeeDropDown({ value, onChange }: EmployeeDropDownProps) {
    const [open, setOpen] = React.useState(false); // Dropdown open/close
    const [employeeList, setEmployeeList] = useState<Employee[]>([]); // Sets dropdown to employee list from database

    // Gets the list of employees and sets it as the dropdown list
    useEffect(() => {
        axios.get(API_ROUTES.EMPLOYEE).then((res) => {
            setEmployeeList(res.data); // <-- no map needed
        }).catch((err) => {
            console.error('Error fetching employee list:', err);
        });
    }, []);

    // Finds the selected employeeID from the employeeList
    const selectedEmployee = employeeList.find((e) => e.id === value);

    // Dropdown HTML elements
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button
                        variant="ghost"
                        role="combobox"
                        aria-expanded={open}
                        className="w-[300px] justify-between outline"
                    >
                        {selectedEmployee
                            ? `${selectedEmployee.firstName} ${selectedEmployee.lastName} - ID: ${selectedEmployee.id}`
                            : "Select Employee..."}
                        <ChevronsUpDown className="opacity-50" />
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[300px] p-0">
                    <Command>
                        <CommandInput placeholder="Search employee..." className="h-9" />
                        <CommandList>
                            <CommandEmpty>No employee found</CommandEmpty>
                            <CommandGroup>
                                {employeeList.map((e) => (
                                    <CommandItem
                                        key={e.id}
                                        value={e.id}
                                        onSelect={(currentValue) => {
                                            console.log("Selected employeeID:", currentValue);
                                            onChange?.(currentValue);
                                            setOpen(false);
                                        }}
                                    >
                                        {e.firstName} {e.lastName} - ID: {e.id}
                                        <Check className={cn(
                                            "ml-auto",
                                            value === e.id ? "opacity-100" : "opacity-0"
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
