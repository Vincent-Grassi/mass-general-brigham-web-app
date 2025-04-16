"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
interface DepartmentDropdownProps {
    onDepartmentChange: (department: string) => void;
}
export default function DepartmentDropdown({ onDepartmentChange }: DepartmentDropdownProps) {
    const [departments, setDepartments] = useState<string[]>([]);
    const [selectedDepartment, setSelectedDepartment] = useState<string>("");
    // Fetch the list of departments (assuming your API returns something like [{ department: "HR" }, { department: "Sales" }, ...])
    useEffect(() => {
        async function fetchDepartments() {
            try {
                const response = await axios.get("/api/departments"); // adjust endpoint as needed
                const deps = response.data.map((item: { department: string }) => item.department);
                setDepartments(deps);
            } catch (error) {
                console.error("Error fetching departments:", error);
            }
        }
        fetchDepartments();
    }, []);
    const handleValueChange = (value: string) => {
        setSelectedDepartment(value);
        onDepartmentChange(value); // Pass the selected department to the parent
    };
    return (
        <Select value={selectedDepartment} onValueChange={handleValueChange}>
            <SelectTrigger>
                <SelectValue placeholder="Select Department" />
            </SelectTrigger>
            <SelectContent>
                {departments.map((dept, index) => (
                    <SelectItem key={index} value={dept}>
                        {dept}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
}
