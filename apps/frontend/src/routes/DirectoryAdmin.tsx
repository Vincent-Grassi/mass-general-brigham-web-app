import React, { useState, useEffect } from 'react';
import DirectoryComponent from '@/components/DirectoryComponent.tsx';
import LocationDropdown from '@/components/LocationDropdown.tsx';
import { useAuth0 } from '@auth0/auth0-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group.tsx';
import { Label } from '@/components/ui/label';
import { useAlgoContext } from '@/components/contexts/context.ts';
import AlgoContextType from '@/components/contexts/context.ts';
import { Button } from '@/components/ui/button.tsx';

const DirectoryAdmin: () => JSX.Element = () => {
    const [selectedLocation, setSelectedLocation] = useState<string>('');
    const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();
    const algoCont: AlgoContextType = useAlgoContext();
    const [selectedAlgo, setSelectedAlgo] = useState<string>('Dijkstra');
    const [saveSettings, setSaveSettings] = useState<boolean>(false);

    useEffect((): void => {
        if (!isLoading && !isAuthenticated) {
            loginWithRedirect();
        }
    }, [isLoading, isAuthenticated, loginWithRedirect]);

    return (
        <div className="w-full min-h-screen bg-background pt-12 pb-12">
            <h1 className="ml-10 mb-10 text-4xl font-bold text-[#122140]">Directory Admin Settings</h1>
            <h2 className="ml-10 mb-1 text-2xl font-bold text-primary">Import/Export Directory</h2>
            <p className="ml-10 mb-5 text-lg text-primary">
                Select a hospital location using the dropdown below. <br/>
                You can then export the current directory data as a CSV file or import a new directory CSV to update the system.
            </p>
            <div className="ml-10">
            <LocationDropdown
                onSelect={(value: string): void => {
                    setSelectedLocation(value);
                }}
            />
            </div>
            <div className="w-full flex justify-center mt-4 mb-10">
                <DirectoryComponent location={selectedLocation} />
            </div>
            <h3 className="ml-10 mb-1 text-2xl font-bold text-primary">Pathfinding Algorithm Settings</h3>
            <p className="ml-10 mb-5 text-lg text-primary">
                Select the algorithm used for pathfinding between hospital locations.
            </p>
            <div className="flex flex-col ml-10 mt-4 gap-4">
                <RadioGroup className="flex flex-col gap-4">
                    <div className="flex items-center space-x-3">
                        <RadioGroupItem
                            value="Dijkstra"
                            id="Dijkstra"
                            className="border-primary border-2"
                            onClick={(): void => {
                                setSelectedAlgo('Dijkstra');
                            }}
                    />
                    <Label htmlFor="Dijkstra" className="text-lg text-primary">Dijkstra</Label>
                    </div>
                    <div className="flex items-center space-x-3">
                        <RadioGroupItem
                            value="BFS"
                            id="BFS"
                            className="border-primary border-2"
                            onClick={(): void => {
                                setSelectedAlgo('BFS');
                            }}
                        />
                        <Label htmlFor="BFS" className="text-lg text-primary">BFS</Label>
                    </div>
                    <div className="flex items-center space-x-3">
                        <RadioGroupItem
                            value="DFS"
                            id="DFS"
                            className="border-primary border-2"
                            onClick={(): void => {
                                setSelectedAlgo('DFS');
                            }}
                        />
                        <Label htmlFor="DFS" className="text-lg text-primary">DFS</Label>
                    </div>
                </RadioGroup>
            </div>
            <div className="flex justify-start ml-10 mt-6">
                 <Button className=""
                         onClick={(): void => {
                             algoCont.setAlgo(selectedAlgo);
                             setSaveSettings(true);
                             setTimeout(() => setSaveSettings(false), 5000);
                         }}
                 >
                     Save Settings
                 </Button>

                {saveSettings && (
                    <div className="fixed top-0 right-5 bg-white text-primary px-6 py-3 rounded-lg shadow-lg z-50 transition-opacity duration-300">
                        Settings saved successfully!
                    </div>
                )}
            </div>
        </div>
    );
};

export default DirectoryAdmin;
