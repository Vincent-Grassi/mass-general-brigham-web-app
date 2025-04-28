import React, { useState, useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group.tsx';
import { Label } from '@/components/ui/label';
import { useAlgoContext } from '@/components/contexts/context.ts';
import AlgoContextType from '@/components/contexts/context.ts';
import { Button } from '@/components/ui/button.tsx';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

const AlgoCard: () => JSX.Element = () => {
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
            <Card className="w-150 ml-5">
                <CardHeader>
                    <CardTitle>Pathfinding Algorithm Settings</CardTitle>
                    <CardDescription>
                        Select the algorithm used for pathfinding between hospital locations.
                    </CardDescription>
                </CardHeader>
                <CardContent>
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
                                <Label htmlFor="Dijkstra" className="text-base text-primary">Dijkstra</Label>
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
                                <Label htmlFor="BFS" className="text-base text-primary">BFS</Label>
                            </div>
                            <div className="flex justify-items-start space-x-3">
                                <RadioGroupItem
                                    value="DFS"
                                    id="DFS"
                                    className="border-primary border-2"
                                    onClick={(): void => {
                                        setSelectedAlgo('DFS');
                                    }}
                                />
                                <Label htmlFor="DFS" className="text-base text-primary">DFS</Label>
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
                </CardContent>
            </Card>
    );
};

export default AlgoCard;
