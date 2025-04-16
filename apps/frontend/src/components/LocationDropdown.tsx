import React, { useState } from 'react';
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
}: LocationDropdownProps) => {
    const [label, setLabel] = useState<string>(defaultLabel);

    const handleChange = (val: string): void => {
        const selected = locationOptions.find((loc: LocationOption): boolean => loc.value === val);
        if (selected) {
            setLabel(selected.label);
            onSelect(selected.value);
        }
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="w-full bg-sky-50">
                <div className="p-5">{label}</div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-full">
                <DropdownMenuLabel>Locations</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup onValueChange={handleChange}>
                    {locationOptions.map((loc: LocationOption) => (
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
