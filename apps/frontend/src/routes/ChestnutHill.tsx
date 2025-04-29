import React, { useState, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import DefaultDirectoryPage from '@/components/directoryPages/chestnutDirectory/exampleDirectoryPage';
import ChestnutHillLocationCard from "@/components/ui/PlanAVisitCards/chestunut-hill-location-card.tsx";

const ChestnutHill: () => JSX.Element = () => {
    const location = 'chestnut'; // Hardcoded

    const [departments, setDepartments] = useState<string[]>([]);
    const [selectedDepartment, setSelectedDepartment] = useState<string>('');

    useEffect((): void => {
        const fetchDepartments: () => Promise<void> = async () => {
            try {
                const response: Response = await fetch(
                    `/api/directory/by-location/${encodeURIComponent(location)}`
                );
                const data = await response.json();
                setDepartments(data);
                //makes the landing page automatically on the first department in the scroll area
                if (data.length > 0) {
                    setSelectedDepartment(data[0]);
                }
            } catch (err) {
                console.error(err);
                setDepartments([]);
            }
        };

        fetchDepartments();
    }, []);

    return (
        <div className="flex flex-row min-h-screen w-full">
        <div className="bg-background flex flex-row p-4 gap-4">
            {/*//left side of screen with list of departments*/}
            <div className="flex flex-col w-[20%] min-h-screen">
                <h2 className="border-3 bg-primary border-accent text-xl text-center text-white p-3 mt-26 mb-3">Departments</h2>
                <ScrollArea className="bg-white border-3 border-primary p-4 flex justify-center mt-3 max-h-[80vh] overflow-auto">
                    <div className="flex flex-col gap-2">
                        {departments.map((dept: string) => (
                            <div
                                key={dept}
                                className="flex items-center justify-center w-full py-1"
                            >
                                <Button
                                    variant="ghost"
                                    className="hover:rounded-none text-sm w-full text-center whitespace-break-spaces"
                                    onClick={(): void => setSelectedDepartment(dept)}
                                >
                                    {dept}
                                </Button>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </div>

            <div className="flex flex-col w-full">
                <div className="flex justify-start max-w-full max-h-full">
                    {selectedDepartment ? (
                        <div className="max-w-full">
                            <DefaultDirectoryPage
                                location={location}
                                department={selectedDepartment}
                            />
                        </div>
                    ) :
                        //right side of the screen with hospital info
                        (
                        <div className="relative rounded-lg w-full">
                            <div className="p-6">
                                <h1 className="text-5xl font-bold text-[#122140] -ml-45 mb-7">
                                    Mass General Brigham Healthcare Center (Chestnut Hill)
                                </h1>
                                <img
                                    src="/chestnuthillPic.jpg"
                                    alt="Chestnut Hill"
                                    className="border-5 border-primary w-full h-auto object-cover mb-3"
                                />
                                <h2 className="font-bold text-primary text-3xl mt-7 mb-4">Visitor Information</h2>
                                    <ChestnutHillLocationCard />
                            </div>
                        </div>
                        )}
                </div>
            </div>
        </div>
        </div>
    );
};

export default ChestnutHill;
