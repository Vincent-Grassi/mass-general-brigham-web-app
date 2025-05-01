import React, { useState, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import LocationDropdown from '@/components/LocationDropdown.tsx';
import DefaultDirectoryPage from '@/components/directoryPages/chestnutDirectory/exampleDirectoryPage.tsx';
import {AppointmentCard} from "@/components/AppointmentCard.tsx";
import {VisitorInfo} from "@/components/VisitorInfo.tsx";
import {LocationAccordion} from "@/components/LocationAccordion.tsx";

const DirectoryInfo: () => JSX.Element = () => {
    const [departments, setDepartments] = useState<string[]>([]);
    const [selectedLocation, setSelectedLocation] = useState<string>('');
    const [selectedDepartment, setSelectedDepartment] = useState<string>('');

    const handleLocation: (location: string) => Promise<void> = async (location: string) => {
        try {
            const response: Response = await fetch(
                `/api/directory/by-location/${encodeURIComponent(location)}`
            );
            const fullResponse: Response = await fetch(
                `/api/directory/by-location-all/${encodeURIComponent(location)}`
            );
            // if (!response.ok) throw new Error('Failed to fetch departments');
            const full = await fullResponse.json();
            const data = await response.json();
            console.log(location, data);
            console.log(full);
            setDepartments(data);
        } catch (err) {
            console.error(err);
            setDepartments([]); // Reset departments on error
        }
    };

    useEffect((): void => {
        if (selectedLocation) {
            handleLocation(selectedLocation);
        }
    }, [selectedLocation]); // Trigger API call whenever selectedLocation changes

    return (
        <div className="flex flex-col min-h-screen w-full bg-background">
                <div className="relative w-full py-10">
                    <img
                        src="/plan-a-visit-hero.png"
                        alt="Nurse helping patient"
                        className="w-full h-auto object-cover"
                    />
                    <div className="absolute inset-0 flex items-center justify-end pr-15 text-[#122140]">
                        <div className="max-w-md">
                            <h1 className="text-5xl font-bold mb-4">Plan a Visit With Us</h1>
                            <p className="text-xl">
                                Learn more about our hospital locations and services available to support you
                                and your loved ones.
                            </p>
                        </div>
                    </div>
                </div>
            <div className="flex flex-col items-center justify-center">
                <VisitorInfo/>
                <LocationAccordion/>
            </div>
        </div>
    );
}

export default DirectoryInfo;