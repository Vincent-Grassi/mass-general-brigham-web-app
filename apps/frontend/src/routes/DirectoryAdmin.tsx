import React, { useState, useEffect } from 'react';
import DirectoryComponent from '@/components/DirectoryComponent.tsx';
import LocationDropdown from '@/components/LocationDropdown.tsx';
import { useAuth0 } from '@auth0/auth0-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group.tsx';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button.tsx';
import { useAlgoContext } from '@/components/contexts/context.ts';
import AdminProtectedRoute from '@/components/AdminProtectedRoutes.tsx';
import AlgoContextType from '@/components/contexts/context.ts';

const DirectoryAdmin = () => {
    const [destination, setDestination] = useState<string>('');
    const [departments, setDepartments] = useState<string[]>([]);
    const [selectedLocation, setSelectedLocation] = useState<string>('');
    //const { getAccessTokenSilently, isAuthenticated, isLoading, loginWithRedirect } = useAuth0();
    const algoCont = useAlgoContext();

    const handleLocation = async (location: string) => {
        try {
            // if (!isAuthenticated) return;

            //const token = await getAccessTokenSilently();

            const response = await fetch(
                `/api/directory/by-location/${encodeURIComponent(location)}`
                // {
                //     headers: {
                //         Authorization: `Bearer ${token}`,
                //     },
                // }
            );
            const fullresponse = await fetch(
                `/api/directory/by-location-all/${encodeURIComponent(location)}`
                // {
                //     headers: {
                //         Authorization: `Bearer ${token}`,
                //     },
                // }
            );
            if (!response.ok) throw new Error('Failed to fetch departments');
            const full = await fullresponse.json();
            const data = await response.json();
            console.log(location, data);
            console.log(full);
            setDepartments(data);
            setDestination(full[0].address); // Set the address for the destination
        } catch (err) {
            console.error(err);
            setDepartments([]); // Reset departments on error
        }
    };
    /*
    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            loginWithRedirect();
        }
    }, [isLoading, isAuthenticated, loginWithRedirect]);

     */

    useEffect(() => {
        if (selectedLocation) {
            handleLocation(selectedLocation);
        }
    }, [selectedLocation]); // Trigger API call whenever selectedLocation changes

    return (
        <AdminProtectedRoute>
            <div className="w-full min-h-screen bg-background pt-12 pb-12">
                <div className="flex justify-center">
                    <LocationDropdown
                        onSelect={(value) => {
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
                            onClick={() => {
                                algoCont.setAlgo('Dijkstra');
                            }}
                        />
                        <Label htmlFor="Dijkstra">Dijkstra</Label>
                        <RadioGroupItem
                            value="BFS"
                            id="BFS"
                            onClick={() => {
                                algoCont.setAlgo('BFS');
                            }}
                        />
                        <Label htmlFor="BFS">BFS</Label>
                        <RadioGroupItem
                            value="DFS"
                            id="DFS"
                            onClick={() => {
                                algoCont.setAlgo('DFS');
                            }}
                        />
                        <Label htmlFor="DFS">DFS</Label>
                    </RadioGroup>
                </div>
            </div>
        </AdminProtectedRoute>
    );
};

export default DirectoryAdmin;
