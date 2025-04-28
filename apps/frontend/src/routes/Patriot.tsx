import React, { useState, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import DefaultDirectoryPage from '@/components/directoryPages/chestnutDirectory/exampleDirectoryPage';
import { FlickeringGrid } from '@/components/ui/flickering-grid';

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
        <div className="bg-background flex flex-row mt-5 p-4 gap-4">
            {/*//left side of screen with list of departments*/}
            <div className="bg-white p-4 rounded-lg border-2 border-primary flex flex-col items-center">
                <div className="bg-primary text-white font-semibold text-md px-6 py-2 rounded-full mb-4">
                    Departments
                </div>
                <ScrollArea className="p-4 flex justify-center rounded-lg overflow-auto mt-3 h-[120vh] border-primary border-2 bg-white">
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
                            <div className="p-6">
                                <div className="text-xl text-primary">
                                    <h1 className="text-5xl font-bold text-[#122140] mb-5">
                                        Mass General Brigham Healthcare Center (Patriot Place)
                                    </h1>
                                    <img
                                        src="/2022PatriotPlacePic.jpg"
                                        alt="Patriot Place Phot"
                                        className="w-full h-100 object-cover mb-3"
                                    />
                                    <p>
                                        <strong>Address:</strong><br />
                                        850 Boylston Street<br />
                                        Chestnut Hill, MA 02467
                                    </p>
                                    <p>
                                        <strong>Phone:</strong><br />
                                        800-294-9999
                                    </p>
                                    <p>
                                        <strong>Hours of Operation:</strong><br />
                                        Monday–Friday: 8:00 AM – 5:30 PM<br />
                                        Saturday–Sunday: CLOSED
                                    </p>
                                    <p>
                                        <strong>Parking Information:</strong><br />
                                        Free on-site parking. Valet service available weekdays.
                                    </p>
                                    <p>
                                        <strong>Directions:</strong><br />
                                        Accessible via MBTA Bus 60 or driving via Route 9.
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

export default Patriot;
