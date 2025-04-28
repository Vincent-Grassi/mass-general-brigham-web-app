import React, { useState, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import DefaultDirectoryPage from '@/components/directoryPages/chestnutDirectory/exampleDirectoryPage';
import { FlickeringGrid } from '@/components/ui/flickering-grid';

const Faulkner: () => JSX.Element = () => {
    const location = 'faulkner'; // Hardcoded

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
            } catch (err) {
                console.error(err);
                setDepartments([]);
            }
        };

        fetchDepartments();
    }, []);

    return (
        <div className="bg-background flex flex-row p-4 gap-4">
            {/*//left side of screen with list of departments*/}
            <div className="flex flex-col w-[20%] min-h-screen">
                <ScrollArea className="bg-white p-4 flex justify-center rounded-lg overflow-auto mt-3 h-[85vh]">
                    <h2 className="text-lg font-bold text-center text-primary mb-4">Departments</h2>
                    <div className="flex flex-col gap-2">
                        {departments.map((dept: string) => (
                            <div
                                key={dept}
                                className="flex items-center justify-center w-full py-1"
                            >
                                <Button
                                    variant="ghost"
                                    className="text-sm w-full text-center whitespace-break-spaces"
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
                    ) : (
                        <div className="relative rounded-lg w-full min-h-[800px] bg-background">
                            {/*<FlickeringGrid*/}
                            {/*    className="z-0 absolute inset-0 size-full"*/}
                            {/*    squareSize={10}*/}
                            {/*    gridGap={6}*/}
                            {/*    color="#033F73"*/}
                            {/*    maxOpacity={0.5}*/}
                            {/*    flickerChance={0.1}*/}
                            {/*/>*/}
                            <div className="p-6">
                                <div className="text-xl text-primary">
                                    <h1 className="text-5xl font-bold text-[#122140] mb-5">
                                        Mass General Brigham Healthcare Center (Faulkner)
                                    </h1>
                                    <img
                                        src="/faulknerPic.jpg"
                                        alt="Faulkner Photo"
                                        className="w-full h-100 object-cover mb-3"
                                    />
                                    <p>
                                        <strong>Address:</strong><br />
                                        850 Boylston Street<br />
                                        Chestnut Hill, MA 02467 <br />
                                    </p>
                                    <p>
                                        <strong>Phone:</strong><br />
                                        800-294-9999 <br />
                                    </p>
                                    <p>
                                        <strong>Hours of Operation:</strong><br />
                                        Monday–Friday: 8:00 AM – 5:30 PM <br />
                                        Saturday–Sunday: CLOSED <br />
                                    </p>
                                    <p>
                                        <strong>Parking Information:</strong> <br />
                                        Free on-site parking. Valet service available weekdays. <br />
                                    </p>
                                    <p>
                                        <strong>Directions:</strong> <br />
                                        Use our Navigation Page to help find your way there! <br />
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Faulkner;
