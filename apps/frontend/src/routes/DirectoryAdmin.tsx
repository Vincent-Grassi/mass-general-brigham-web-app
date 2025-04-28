import React, { useEffect } from 'react';
import { useAuth0 } from '@auth0/auth0-react';
import ImportExportCard from '@/components/ImportExportCard.tsx';
import AlgoCard from "@/components/AlgoCard.tsx";
import AboutUsCard from '@/components/AboutUsCard.tsx';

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

            <div className="flex items-start gap-6 px-10 h-[600px]">
                <div className="w-1/2 h-full">
                    <ImportExportCard />
                </div>

                <div className="w-1/2 flex flex-col h-full gap-4">
                    <div className="w-1/2 h-1/3">
                        <AlgoCard />
                    </div>
                    <div className="w-1/2 h-2/3">
                        <AboutUsCard />
                    </div>
                </div>
            </div>
        </div>



    );
};

export default DirectoryAdmin;
