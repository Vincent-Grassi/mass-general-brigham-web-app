import React, { useState, useEffect } from 'react';
import DirectoryComponent from '@/components/DirectoryComponent.tsx';
import LocationDropdown from '@/components/LocationDropdown.tsx';

const Directory = () => {
    const [destination, setDestination] = useState<string>('');
    const [departments, setDepartments] = useState<string[]>([]);
    const [selectedLocation, setSelectedLocation] = useState<string>('');

    const handleLocation = async (location: string) => {
        try {
            const response = await fetch(
                `/api/directory/by-location/${encodeURIComponent(location)}`
            );
            const fullresponse = await fetch(
                `/api/directory/by-location-all/${encodeURIComponent(location)}`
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

    useEffect(() => {
        if (selectedLocation) {
            handleLocation(selectedLocation);
        }
    }, [selectedLocation]); // Trigger API call whenever selectedLocation changes

    return (
        <div className="w-full h-screen bg-background border-b border-gray-300 py-6 shadow-md mt-10">
            <div className="flex justify-center">
                <LocationDropdown
                    onSelect={(value) => {
                        setSelectedLocation(value);
                    }}
                />
            </div>
            <br/>
            <div className="flex justify-center">
        {/*<div className="grid grid-cols-2 gap-10">*/}
        {/*    <img*/}
        {/*        src="/import-icon.png"*/}
        {/*        alt="Import Icon"*/}
        {/*        className="w-full h-80 cursor-pointer"*/}
        {/*        />*/}
        {/*    <img*/}
        {/*        src="/export-icon.png"*/}
        {/*        alt="Export Icon"*/}
        {/*        className="w-full h-80 cursor-pointer"*/}
        {/*    />*/}
        {/*</div>*/}
            </div>
            {selectedLocation && (
                <div className="w-full flex justify-center mt-12">
                    <DirectoryComponent location={selectedLocation} />
                </div>
            )}
        </div>
    );
};

export default Directory;
