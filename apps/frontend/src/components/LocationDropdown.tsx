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
    className?: string;
}

const locationOptions: LocationOption[] = [
    { label: 'Chestnut Hill', value: 'chestnut' },
    { label: '20 Patriot Place', value: 'patriot' },
    { label: '22 Patriot Place', value: 'patriot' },
    { label: 'Faulkner', value: 'faulkner' },
    { label: 'Main Campus', value: 'main' },
];

const LocationDropdown: React.FC<LocationDropdownProps> = ({
    onSelect,
    defaultLabel = 'Pick Location',
}) => {
    const [label, setLabel] = useState<string>(defaultLabel);

    const handleChange = (val: string) => {
        const selected = locationOptions.find((loc) => loc.label === val);
        if (selected) {
            setLabel(selected.label);
            onSelect(selected.value);
        }
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger className="bg-[#033F73] text-white shadow-sm border-[3px] border-[#F2C063] hover:bg-[#F2C063] hover:text-black rounded-lg">
                <div className="p-5">{label}</div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-full z-50">
                <DropdownMenuLabel>Locations</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuRadioGroup onValueChange={handleChange}>
                    {locationOptions.map((loc) => (
                        <DropdownMenuRadioItem key={loc.label} value={loc.label}>
                            {loc.label}
                        </DropdownMenuRadioItem>
                    ))}
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
};

export default LocationDropdown;
