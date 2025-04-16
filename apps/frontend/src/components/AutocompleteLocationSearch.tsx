'use client';
import React from 'react';
import { MapPin } from 'lucide-react';
import { Input } from '@/components/ui/input.tsx';
import { useState, useEffect } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button.tsx';

type Props = {
    setStartLocation: (location: google.maps.LatLng) => void;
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

    const result: Promise<{ suggestions: google.maps.places.AutocompleteSuggestion[] }> =
        await google.maps.places.AutocompleteSuggestion.fetchAutocompleteSuggestions(request);
    return result;
}

const AutocompleteLocationSearch: React.FC<Props> = ({ setStartLocation }: Props) => {
    const [input, setInput] = React.useState<string>('');
    const [open, setOpen] = React.useState(false);
    const [suggestions, setSuggestions] = useState<google.maps.places.AutocompleteSuggestion[]>([]);
    const [currentLocation, setCurrentLocation] = useState<GeolocationPosition>();

    const getLocation = (): void => {
        navigator.geolocation.getCurrentPosition((position: GeolocationPosition): void => {
            setCurrentLocation(position);
        });
    };

    const handleLocationSelect = async (
        selected: google.maps.places.AutocompleteSuggestion
    ): Promise<void> => {
        const place: google.maps.places.Place = selected.toPlace();

        await place.fetchFields({
            fields: ['location'],
        });

        setStartLocation(place.location);
    };
    useEffect((): void => {
        const getSuggestions = async (): Promise<void> => {
            try {
                const sugz: { suggestions: google.maps.places.AutocompleteSuggestion[] } =
                    await fetchSuggestions(input);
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
                    placeholder="Start Location"
                    onClick={(): void => {
                        setOpen(true);
                        getLocation();
                    }}
                    onChange={(e): void => {
                        setInput(e.target.value);
                    }}
                    value={input}
                />
            </PopoverTrigger>
            <PopoverContent className="w-flex p-0">
                <ScrollArea>
                    <div>
                        <Button
                            variant="ghost"
                            className="text-sm w-full text-left whitespace-break-spaces"
                            onClick={(): void => {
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
                        </Button>
                        {suggestions.map((suggestion) => (
                            <div
                                key={suggestion.placePrediction.placeId}
                                className="flex items-center justify-center w-full py-1"
                            >
                                <Button
                                    variant="ghost"
                                    className="text-sm w-full text-left whitespace-break-spaces"
                                    onClick={(): void => {
                                        const selectedText = suggestion.placePrediction.text.text;
                                        setInput(selectedText);
                                        handleLocationSelect(suggestion.placePrediction);
                                        setOpen(false);
                                    }}
                                >
                                    <MapPin />
                                    {suggestion.placePrediction.text.text}
                                </Button>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </PopoverContent>
        </Popover>
    );
};

export default AutocompleteLocationSearch;
