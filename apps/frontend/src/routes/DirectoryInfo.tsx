import React, { useState, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import LocationDropdown from '@/components/LocationDropdown.tsx';
import DefaultDirectoryPage from '@/components/directoryPages/chestnutDirectory/exampleDirectoryPage.tsx';
import {AppointmentCard} from "@/components/AppointmentCard.tsx";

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
                    <div className="absolute inset-0 flex items-center justify-end pr-30 text-[#122140]">
                        <div className="max-w-md">
                            <h1 className="text-4xl font-bold mb-4">Plan a Visit With Us</h1>
                            <p className="text-xl">
                                Learn more about our hospital locations and services available to support you
                                and your loved ones.
                            </p>
                        </div>
                    </div>
                </div>

            <div className="flex items-center justify-center">
                <div className="bg-white p-10 shadow-md w-full mx-10 mb-10">
                    <h2 className="text-3xl font-medium mb-8 text-center">Visitor Resources</h2>
                    <div className="grid grid-cols-4 grid-rows-2 gap-10">
                        <div>
                            <img
                                src="/plan-a-visit-hero.png"
                                alt="Nurse helping patient"
                                className="w-full h-auto object-cover"
                            />
                            <h2 className="font-bold text-center m-3">Parking</h2>
                            <p>Mass General Hospital offers convenient parking garages and valet services for visitors and patients. Accessible parking spaces are available near main entrances. Be sure to check parking rates and validation options.</p>
                    </div>
                        <div>
                            <img
                                src="/plan-a-visit-hero.png"
                                alt="Nurse helping patient"
                                className="w-full h-auto object-cover"
                            />
                            <h2 className="font-bold text-center m-3">Food & Dining</h2>
                            <p>Enjoy a variety of on-site dining options, including cafeterias, coffee shops, and grab-and-go stations located throughout the hospital.</p>
                        </div>

                        <div>
                            <img
                                src="/plan-a-visit-hero.png"
                                alt="Nurse helping patient"
                                className="w-full h-auto object-cover"
                            />
                            <h2 className="font-bold text-center m-3">Security</h2>
                            <p>Your safety is our priority. Security officers are available 24/7 to assist visitors, monitor hospital grounds, and ensure a secure environment.</p>
                        </div>

                        <div>
                            <img
                                src="/plan-a-visit-hero.png"
                                alt="Nurse helping patient"
                                className="w-full h-auto object-cover"
                            />
                            <h2 className="font-bold text-center m-3">Schedule an Appointment</h2>
                            <p>Plan your visit by scheduling an appointment online or by phone.</p>
                        </div>

                        <div>
                            <img
                                src="/plan-a-visit-hero.png"
                                alt="Nurse helping patient"
                                className="w-full h-auto object-cover"
                            />
                            <h2 className="font-bold text-center m-3">Retail Stores & Pharmacy</h2>
                            <p>Visit our on-site pharmacy and gift shops for prescription pick-ups, wellness products, flowers, and gifts for loved ones.</p>
                        </div>

                        <div>
                            <img
                                src="/plan-a-visit-hero.png"
                                alt="Nurse helping patient"
                                className="w-full h-auto object-cover"
                            />
                            <h2 className="font-bold text-center m-3">Accessibility Services</h2>
                            <p>We are committed to providing accessible care. Wheelchairs are available at entrances, and elevators are equipped for accessibility. Please notify staff in advance if you need special assistance during your visit.</p>
                        </div>

                        <div>
                            <img
                                src="/plan-a-visit-hero.png"
                                alt="Nurse helping patient"
                                className="w-full h-auto object-cover"
                            />
                            <h2 className="font-bold text-center m-3">Visitor Guidelines</h2>
                            <p>Learn about our current visitor policies, including visiting hours, and patient room restrictions.</p>
                        </div>

                        <div>
                            <img
                                src="/plan-a-visit-hero.png"
                                alt="Nurse helping patient"
                                className="w-full h-auto object-cover"
                            />
                            <h2 className="font-bold text-center m-3">Transportation & Directions</h2>
                            <p>Get detailed directions whether arriving by car, subway, bus, or rideshare. Shuttle services are available between some Mass General Brigham locations. Click below for maps and route planners.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DirectoryInfo;
