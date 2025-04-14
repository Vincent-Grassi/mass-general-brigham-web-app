import React, { createContext, useContext } from 'react';
import { useLoadScript } from '@react-google-maps/api';

type GoogleMapsContextType = {
    isLoaded: boolean;
    loadError: Error | null;
};

const GoogleMapsContext = createContext<GoogleMapsContextType>({
    isLoaded: false,
    loadError: null,
});

export const useGoogleMaps = () => useContext(GoogleMapsContext);

const libraries: google.maps.Library[] = ['places', 'maps', 'geocoding', 'geometry', 'core', 'drawing'];

type Props = {
    children: React.ReactNode;
};

export const GoogleMapsProvider = ({ children }: Props) => {
    const { isLoaded, loadError } = useLoadScript({
        googleMapsApiKey: import.meta.env.VITE_GOOGLE_API_KEY,
        libraries,
    });

    if (loadError) return <div>Error loading Google Maps API</div>;
    if (!isLoaded) return <div>Loading Google Maps...</div>;

    return (
        <GoogleMapsContext.Provider value={{ isLoaded, loadError }}>
            {children}
        </GoogleMapsContext.Provider>
    );
};