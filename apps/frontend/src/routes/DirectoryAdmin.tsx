import React, { useState, useEffect } from 'react';
import DirectoryComponent from '@/components/DirectoryComponent.tsx';
import LocationDropdown from '@/components/LocationDropdown.tsx';
import { useAuth0 } from '@auth0/auth0-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group.tsx';
import { Label } from '@/components/ui/label';
import { useAlgoContext } from '@/components/contexts/context.ts';
import AlgoContextType from '@/components/contexts/context.ts';

const DirectoryAdmin: () => JSX.Element = () => {
    const [selectedLocation, setSelectedLocation] = useState<string>('');
    const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();
    const algoCont: AlgoContextType = useAlgoContext();

    useEffect((): void => {
        if (!isLoading && !isAuthenticated) {
            loginWithRedirect();
        }
    }, [isLoading, isAuthenticated, loginWithRedirect]);

    return (
        <div className="w-full min-h-screen bg-background pt-12 pb-12">
            <div className="flex justify-center">
                <LocationDropdown
                    onSelect={(value: string): void => {
                        setSelectedLocation(value);
                    }}
                />
            </div>
            <div className="flex justify-center"></div>
            <div className="w-full flex justify-center mt-12">
                <DirectoryComponent location={selectedLocation} />
            </div>
            <div className="flex justify-center mt-12">
                <RadioGroup>
                    <RadioGroupItem
                        value="Dijkstra"
                        id="Dijkstra"
                        onClick={(): void => {
                            algoCont.setAlgo('Dijkstra');
                        }}
                    />
                    <Label htmlFor="Dijkstra">Dijkstra</Label>
                    <RadioGroupItem
                        value="BFS"
                        id="BFS"
                        onClick={(): void => {
                            algoCont.setAlgo('BFS');
                        }}
                    />
                    <Label htmlFor="BFS">BFS</Label>
                    <RadioGroupItem
                        value="DFS"
                        id="DFS"
                        onClick={(): void => {
                            algoCont.setAlgo('DFS');
                        }}
                    />
                    <Label htmlFor="DFS">DFS</Label>
                </RadioGroup>
            </div>
        </div>
    );
};

export default DirectoryAdmin;
