import React, { useEffect, useState } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import ImportExportCard from '@/components/ImportExportCard.tsx';
import AlgoCard from '@/components/AlgoCard.tsx';
import AboutUsCard from '@/components/AboutUsCard.tsx';
import CreditsCard from '@/components/ui/CreditsCard.tsx';
import DirectoryComponent from '@/components/DirectoryComponent.tsx';
import LocationDropdown from '@/components/LocationDropdown.tsx';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group.tsx';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button.tsx';
import { useAlgoContext } from '@/components/contexts/context.ts';
import AdminProtectedRoute from '@/components/AdminProtectedRoutes.tsx';
import AlgoContextType from '@/components/contexts/context.ts';
import AverageFeedbackCard from "@/components/AverageFeedbackCard.tsx";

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
    }, [selectedLocation]);

    return (
        <AdminProtectedRoute>
            <div className="w-full min-h-screen bg-background pt-12 pb-12">
                <h1 className="ml-12 mb-10 text-4xl font-bold text-[#122140]">
                    Directory Admin Settings
                </h1>
                <div className="flex items-start gap-6 px-10">
                    <div className="h-full">
                        <ImportExportCard />
                    </div>
                    <div className="flex flex-col gap-8">
                        <div className="flex flex-row gap-4 w-full">
                            <div className="w-2/3 h-full">
                                <AlgoCard />
                            </div>
                            <div className="h-full">
                                <AverageFeedbackCard/>
                            </div>
                        </div>

                        <div className="flex flex-row gap-4 w-full">
                            <AboutUsCard />
                            <CreditsCard />
                        </div>
                    </div>
                </div>
            </div>
        </AdminProtectedRoute>
    );
};

export default DirectoryAdmin;
