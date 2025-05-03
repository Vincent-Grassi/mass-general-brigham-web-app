import React, { useState, useEffect } from 'react';
import DirectoryComponent from '@/components/DirectoryComponent.tsx';
import LocationDropdown from '@/components/LocationDropdown.tsx';
import { useAuth0 } from '@auth0/auth0-react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

const ImportExportCard: () => JSX.Element = () => {
    const [selectedLocation, setSelectedLocation] = useState<string>('');
    const {isAuthenticated, isLoading, loginWithRedirect} = useAuth0();

    useEffect((): void => {
        if (!isLoading && !isAuthenticated) {
            loginWithRedirect();
        }
    }, [isLoading, isAuthenticated, loginWithRedirect]);

    return (
        <div>
            <Card className="w-[700px] h-full">
                <CardHeader>
                    <CardTitle>Import/Export Directory</CardTitle>
                    <CardDescription>
                        Select a hospital location using the dropdown below. <br/>
                        You can then export the current directory data as a CSV file or import a new directory CSV to update the
                        system.
                    </CardDescription>
                </CardHeader>
                <CardContent className='flex flex-col justify-between h-full my-10'>
                    {/* <div className="mt-10"> */}
                        <LocationDropdown
                            onSelect={(value: string): void => {
                                setSelectedLocation(value);
                            }}
                        />
                    {/* </div> */}
                    {/* <div className="w-full flex justify-center mt-8 mb-10"> */}
                        <DirectoryComponent location={selectedLocation}/>
                    {/* </div> */}
                </CardContent>
            </Card>
        </div>
    )
}
    export default ImportExportCard;
