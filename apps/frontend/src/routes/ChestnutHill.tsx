import React, { useState, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import DefaultDirectoryPage from '@/components/directoryPages/chestnutDirectory/exampleDirectoryPage';
import { FlickeringGrid } from '@/components/ui/flickering-grid';

const ChestnutHill: () => JSX.Element = () => {
    const location = 'Chestnut Hill'; // Hardcoded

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
        <div className="h-screen flex flex-row p-4 gap-4">
            <div className="flex flex-col w-[20%] h-screen">
                <ScrollArea className="bg-sky-50 p-4 flex justify-center h-screen overflow-auto mt-3">
                    <div>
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
                        <div className="relative rounded-lg w-full min-h-[800px] bg-background border">
                            <FlickeringGrid
                                className="z-0 absolute inset-0 size-full"
                                squareSize={10}
                                gridGap={6}
                                color="#033F73"
                                maxOpacity={0.5}
                                flickerChance={0.1}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ChestnutHill;
