import React, { useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import ImportExportCard from '@/components/ImportExportCard.tsx';
import AlgoCard from "@/components/AlgoCard.tsx";
import AboutUsCard from '@/components/AboutUsCard.tsx';
import CreditsCard from '@/components/ui/CreditsCard.tsx';

const DirectoryAdmin: () => JSX.Element = () => {
    const { isAuthenticated, isLoading, loginWithRedirect } = useAuth0();

    useEffect((): void => {
        if (!isLoading && !isAuthenticated) {
            loginWithRedirect();
        }
    }, [isLoading, isAuthenticated, loginWithRedirect]);

    return (
        <div className="w-full min-h-screen bg-background pt-12 pb-12">
            <h1 className="ml-10 mb-10 text-4xl font-bold text-[#122140]">
                Directory Admin Settings
            </h1>
            <div className="flex items-start gap-6 px-10">
                {/* Left side */}
                <div className="w-1/2 h-full">
                    <ImportExportCard />
                </div>

                {/* Right side */}
                <div className="w-1/2 flex flex-col gap-4">
                    {/* Pathfinding AlgoCard full width */}
                    <AlgoCard />

                    {/* AboutUsCard + CreditsCard side-by-side */}
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="w-full md:w-1/2">
                            <AboutUsCard />
                        </div>
                        <div className="w-50 md:w-1/2">
                            <CreditsCard />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DirectoryAdmin;
