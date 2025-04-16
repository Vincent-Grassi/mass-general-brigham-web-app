'use client';
import React from 'react';
import { MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input.tsx';
import { useState, useEffect } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ListButton } from '@/components/ui/list-button.tsx';

type Props = {
    setStartLocation: (location: google.maps.LatLng) => void;
};
type InitProps = {
    input: string;
};

async function fetchSuggestions(
    input: string
): Promise<{ suggestions: google.maps.places.AutocompleteSuggestion[] }> {
    const sessionToken = new google.maps.places.AutocompleteSessionToken();

    // Define request options.
    const request = {
        input: input,
        sessionToken: sessionToken,
        locationBias: {
            west: -122.44,
            north: 37.8,
            east: -122.39,
            south: 37.78,
        },
    };

    const result =
        await google.maps.places.AutocompleteSuggestion.fetchAutocompleteSuggestions(request);
    return result;
}

const AutocompleteLocationSearch: React.FC<Props> = ({ setStartLocation }) => {
    const [input, setInput] = React.useState<string>('');
    const [open, setOpen] = React.useState(false);
    const [suggestions, setSuggestions] = useState<google.maps.places.AutocompleteSuggestion[]>([]);
    const [loaded, setLoaded] = React.useState(false);
    const [currentLocation, setCurrentLocation] = useState<GeolocationPosition>();

    const getLocation = () => {
        navigator.geolocation.getCurrentPosition((position) => {
            setCurrentLocation(position);
        });
    };

    const handleLocationSelect = async (selected: google.maps.places.AutocompleteSuggestion) => {
        const place = selected.toPlace();

        await place.fetchFields({
            fields: ['location'],
        });

        setStartLocation(place.location);
    };
    useEffect(() => {
        const getSuggestions = async () => {
            try {
                const sugz = await fetchSuggestions(input);
                setSuggestions(sugz.suggestions); //set suggestions state to returned array
            } catch (error) {
                console.error('Error fetching suggestions:', error);
            }
        };
        if (input) {
            //input may be empty so check, and if so set suggestions to empty array
            getSuggestions();
        } else {
            setSuggestions([]);
        }
    }, [input]); //dependent on input in search box; anytime input changes the suggestions are updated i hope

    return (
        <Popover open={open}>
            <PopoverTrigger>
                <Input
                    type="search"
                    className="w-full"
                    placeholder="Start Location"
                    onClick={() => {
                        setOpen(true);
                        getLocation();
                    }}
                    onChange={(e) => {
                        setInput(e.target.value);
                    }}
                    value={input}
                />
            </PopoverTrigger>
            <PopoverContent className="w-full p-0">
                <ScrollArea>
                    <div>
                        <ListButton
                            variant="ghost"
                            className="text-sm w-full inline-flex h-full text-left justify-right text-primary whitespace-break-spaces"
                            onClick={() => {
                                setInput('Current Location');
                                setStartLocation(
                                    new google.maps.LatLng({
                                        lat: currentLocation.coords.latitude,
                                        lng: currentLocation.coords.longitude,
                                    })
                                );
                                setOpen(false);
                            }}
                        >
                            <MapPin />{' '}
                            {currentLocation === undefined
                                ? 'Location Disabled'
                                : 'Current Location'}
                        </ListButton>
                        {suggestions.map((suggestion) => (
                            <div key={suggestion.placePrediction.placeId}>
                                <ListButton
                                    variant="ghost"
                                    className="text-sm w-full inline-flex h-full text-left justify-left text-primary whitespace-break-spaces"
                                    onClick={() => {
                                        const selectedText = suggestion.placePrediction.text.text;
                                        setInput(selectedText);
                                        handleLocationSelect(suggestion.placePrediction);
                                        setOpen(false);
                                    }}
                                >
                                    <MapPin />
                                    {suggestion.placePrediction.mainText.text}{' '}
                                    <h3 className="text-xs text-right text-muted-foreground">
                                        {suggestion.placePrediction.secondaryText.text}
                                    </h3>{' '}
                                    {/* Name on Button*/}
                                </ListButton>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </PopoverContent>
        </Popover>
    );
};

export default AutocompleteLocationSearch;
