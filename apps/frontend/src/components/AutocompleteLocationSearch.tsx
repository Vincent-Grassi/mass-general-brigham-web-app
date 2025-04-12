'use client';
import React from 'react';
import { Input } from '@/components/ui/input.tsx'
import { useState, useEffect } from 'react';


import { useLoadScript } from '@react-google-maps/api';

type Props = {
    input: string;
}

async function AutocompleteLocationSearchBox(props: Props) {
    let sessionToken = new google.maps.places.AutocompleteSessionToken();

    // Define request options.
    let request = {
        input: props.input,
        sessionToken: sessionToken,
        locationBias: {
            west: -122.44,
            north: 37.8,
            east: -122.39,
            south: 37.78,
        },
    };

    const { suggestions } =
        await google.maps.places.AutocompleteSuggestion.fetchAutocompleteSuggestions(request);







    })
})

    return
    <Input></Input>
    )
}

