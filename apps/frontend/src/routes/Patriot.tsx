import React, { useState, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import DefaultDirectoryPage from '@/components/directoryPages/chestnutDirectory/exampleDirectoryPage';
import { FlickeringGrid } from '@/components/ui/flickering-grid';
import FaulknerLocationCard from "@/components/ui/PlanAVisitCards/faulkner-location-card.tsx";

const Patriot: () => JSX.Element = () => {
    const location = 'patriot'; // Hardcoded

    const [departments, setDepartments] = useState<string[]>([]);
    const [selectedDepartment, setSelectedDepartment] = useState<string>('');

    useEffect(() => {
        const fetchDepartments: () => Promise<void> = async () => {
            try {
                const response: Response = await fetch(
                    `/api/directory/by-location/${encodeURIComponent(location)}`
                );
                const data = await response.json();
                setDepartments(data);
            } catch (err) {
                console.error(err);
                setDepartments([]);
            }
        };

        fetchDepartments();
    }, []);

    return (
        <div className="flex flex-col min-h-screen w-full bg-background">
            <div className="w-full">
                <img
                    src="/patriot-place.png"
                    alt="Patriot Place Photo"
                    className="w-full h-150 object-cover"
                />
                <h1 className="text-5xl font-bold text-center text-[#122140] my-8">
                    Mass General Brigham Healthcare Center (Patriot Place)
                </h1>
            </div>

            <div className="flex flex-row flex-grow p-4 gap-4">
                <div className="flex flex-col w-[20%]">
                    <h2 className="border-3 bg-primary border-accent text-xl text-center text-white p-3 mt-6 mb-3">
                        Departments
                    </h2>
                    <ScrollArea className="bg-white border-3 border-primary p-2 rounded-lg overflow-auto max-h-[80vh]">
                        <div className="flex flex-col gap-2 w-full">
                            {departments.map((dept: string) => (
                                <Button
                                    key={dept}
                                    variant="ghost"
                                    className="hover:rounded-none text-sm w-full text-center whitespace-break-spaces py-2"
                                    onClick={() => setSelectedDepartment(dept)}
                                >
                                    {dept}
                                </Button>
                            ))}
                        </div>
                    </ScrollArea>
                </div>


                <div className="flex flex-col w-full">
                    {selectedDepartment ? (
                        <DefaultDirectoryPage
                            location={location}
                            department={selectedDepartment}
                        />
                    ) : (
                        <div className="relative rounded-lg w-full min-h-[800px] bg-background">
                            <div className="p-6">
                                <h2 className="font-bold text-primary text-3xl mt-2">Visitor Information</h2>
                                <FaulknerLocationCard />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Patriot;
