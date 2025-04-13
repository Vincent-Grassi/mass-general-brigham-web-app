'use client';
import React from 'react';
import { Input } from '@/components/ui/input.tsx'
import { useState, useEffect } from 'react';
import { cn } from "@/lib/utils"
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover"
import{
    ScrollArea
} from '@/components/ui/scroll-area'

import { LoadScript } from '@react-google-maps/api';
import {Check} from "lucide-react";
import {Button} from "@/components/ui/button.tsx";

type Props = {
    setStartLocation: (location: string) => void;
}
type InitProps = {
    input: string;
}

async function fetchSuggestions(input: string ): Promise<{suggestions: google.maps.places.AutocompleteSuggestion[]}>{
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

    const result = await google.maps.places.AutocompleteSuggestion.fetchAutocompleteSuggestions(request);
    return result;
}



const AutocompleteLocationSearch: React.FC<Props> = ({ setStartLocation }) => {
    const [input, setInput] = React.useState<string>('');
    const [label, setLabel] = React.useState<string>("Starting Location");
    const [open, setOpen] = React.useState(false);
    const [suggestions, setSuggestions] = useState<google.maps.places.AutocompleteSuggestion[]>([]);
    const [loaded, setLoaded] = React.useState(false);

    const handleLocationSelect = async (selected: google.maps.places.AutocompleteSuggestion)=>  {
        const place = selected.toPlace();

        await place.fetchFields({
            fields: ["formattedAddress"],
        });

        setStartLocation(place.formattedAddress);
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
        if (input) { //input may be empty so check, and if so set suggestions to empty array
            getSuggestions();
        } else {
            setSuggestions([]);
        }

    }, [input]); //dependent on input in search box; anytime input changes the suggestions are updated i hope

    return(
        // <LoadScript
        //     googleMapsApiKey={import.meta.env.VITE_GOOGLE_API_KEY}
        //     onLoad={() => {
        //         setLoaded(true);
        //     }}
        // >
        <Popover open={open}>
                <PopoverTrigger>
                    <Input
                        type="search"
                        placeholder="Start Location"
                        onClick={() => setOpen(true)}
                        onChange={(e) => {
                            setInput(e.target.value);
                            // Optionally open the popover if there's input
                            // if (!open) setOpen(true);
                            // console.log(open);
                        }}
                        value={input}
                    />
                </PopoverTrigger>
                <PopoverContent className="w-[200px] p-0">
                    <ScrollArea>
                        <div>
                            {suggestions.map((suggestion) => (
                                <div
                                    key={suggestion.placePrediction.placeId}
                                    className="flex items-center justify-center w-full py-1"
                                >
                                    <Button
                                        variant="ghost"
                                        className="text-sm w-full text-center whitespace-break-spaces"
                                        onClick={() => {
                                            const selectedText = suggestion.placePrediction.text.text;
                                            setLabel(selectedText);
                                            setInput(selectedText);
                                            handleLocationSelect(suggestion.placePrediction);
                                            setOpen(false);
                                        }}
                                    >
                                        {suggestion.placePrediction.text.text} {/* Name on Button*/}
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </PopoverContent>
            </Popover>
        // </LoadScript>
    )
}

export default AutocompleteLocationSearch;

