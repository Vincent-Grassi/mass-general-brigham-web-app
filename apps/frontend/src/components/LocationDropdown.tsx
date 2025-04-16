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

type LocationOption = {
    label: string;
    value: string;
};

interface LocationDropdownProps {
    onSelect: (value: string) => void; //can call other function inside here
    defaultLabel?: string;
    className?: string;
}

const locationOptions: LocationOption[] = [
    { label: 'Chestnut Hill', value: 'chestnut' },
    { label: 'Patriot Place', value: 'patriot' },
    { label: 'Main Campus', value: 'main' },
    { label: 'Faulkner', value: 'faulkner' },
];

const LocationDropdown: React.FC<LocationDropdownProps> = ({
    onSelect,
    defaultLabel = 'Pick Location',
}) => {
    const [label, setLabel] = useState<string>(defaultLabel);

    const handleChange = (val: string) => {
        const selected = locationOptions.find((loc) => loc.value === val);
        if (selected) {
            setLabel(selected.label);
            onSelect(selected.value);
        }
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="w-70 border-5 bg-white border-gray-200 rounded-md shadow-sm focus:outline-none">
                <div className="p-5">{label}</div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-full z-50">
                <DropdownMenuLabel>Locations</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup onValueChange={handleChange}>
                    {locationOptions.map((loc) => (
                        <DropdownMenuRadioItem key={loc.value} value={loc.value}>
                            {loc.label}
                        </DropdownMenuRadioItem>
                    ))}
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default LocationDropdown;
