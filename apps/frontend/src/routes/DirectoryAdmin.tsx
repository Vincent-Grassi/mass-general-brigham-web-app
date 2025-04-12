import React, { useState, useEffect } from 'react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import DirectoryComponent from '@/components/DirectoryComponent.tsx';
import LocationDropdown from '@/components/LocationDropdown.tsx';

const Directory = () => {
    const [destination, setDestination] = useState<string>('');
    const [departments, setDepartments] = useState<string[]>([]);
    const [label, setLabel] = useState<string>('Pick Location');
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

    const locationOptions = [
        { label: 'Chestnut Hill', value: 'chestnut' },
        { label: 'Patriot Place', value: 'patriot' },
        { label: 'Main Campus', value: 'main' },
        { label: 'Faulkner', value: 'faulkner' },
    ];

    useEffect(() => {
        if (selectedLocation) {
            handleLocation(selectedLocation);
        }
    }, [selectedLocation]); // Trigger API call whenever selectedLocation changes

    return (
        <div className="relative">
            {' '}
            {label !== 'Pick Location' && (
                <div className="absolute top-4 right-4 z-50">
                    <DirectoryComponent location={selectedLocation} />
                </div>
            )}
            <div className="bg-sky-50 p-4 flex justify-center">
                <LocationDropdown
                    onSelect={(value, label) => {
                        setSelectedLocation(value);
                        setLabel(label);
                    }}
                />
                {/*<DropdownMenu>*/}
                {/*    <DropdownMenuTrigger className="w-full">*/}
                {/*        <div className="p-5">{label}</div>*/}
                {/*    </DropdownMenuTrigger>*/}
                {/*    <DropdownMenuContent className="w-full">*/}
                {/*        <DropdownMenuLabel>Locations</DropdownMenuLabel>*/}
                {/*        <DropdownMenuSeparator />*/}
                {/*        <DropdownMenuRadioGroup*/}
                {/*            onValueChange={(val) => {*/}
                {/*                const selected = locationOptions.find((loc) => loc.value === val);*/}
                {/*                if (selected) {*/}
                {/*                    setLabel(selected.label);*/}
                {/*                    setSelectedLocation(selected.value); //Set the selected location*/}
                {/*                }*/}
                {/*            }}*/}
                {/*        >*/}
                {/*            {locationOptions.map((loc) => (*/}
                {/*                <DropdownMenuRadioItem key={loc.value} value={loc.value}>*/}
                {/*                    {loc.label}*/}
                {/*                </DropdownMenuRadioItem>*/}
                {/*            ))}*/}
                {/*        </DropdownMenuRadioGroup>*/}
                {/*    </DropdownMenuContent>*/}
                {/*</DropdownMenu>*/}
            </div>
        </div>
    );
};

export default Directory;
