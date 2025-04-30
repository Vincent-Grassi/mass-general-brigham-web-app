import axios from 'axios';

export async function getCoordinate(address: string) {
    // Temporarily remove Authorization header for Google Maps API
    const previousAuthorizationHeader = axios.defaults.headers.common['Authorization'];
    delete axios.defaults.headers.common['Authorization'];

    try {
        const response = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json`, {
            params: {
                address: address,
                key: import.meta.env.VITE_GOOGLE_API_KEY,
            },
        });

        console.log(response);

        if (response.status === 200) {
            return response.data.results[0].geometry.location;
        } else {
            console.log('could not locate coordinates for address: ' + address);
        }
    } catch (error) {
        console.error('Error in geocoding request:', error);
    } finally {
        // Restore Authorization header for future requests
        if (previousAuthorizationHeader) {
            axios.defaults.headers.common['Authorization'] = previousAuthorizationHeader;
        } else {
            delete axios.defaults.headers.common['Authorization'];
        }
    }
}
