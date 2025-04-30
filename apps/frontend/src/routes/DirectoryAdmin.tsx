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
            <h1 className="ml-12 mb-10 text-4xl font-bold text-[#122140]">
                Directory Admin Settings
            </h1>
            <div className="flex items-start gap-6 px-10">
                <div className="h-full">
                    <ImportExportCard />
                </div>
                <div className="flex flex-col gap-4">
                    <AlgoCard />

                    <div className="flex flex-row gap-4 w-full">
                            <AboutUsCard />
                            <CreditsCard />
                        </div>
                    </div>
                </div>
            </div>
    );
};

export default DirectoryAdmin;
