import axios from 'axios';
export async function getCoordinate(address: string) {
    const response = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json`, {
        params: {
            address: address,
            key: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
        },
    });
    console.log(response);
    if (response.status === 200) {
        return response.data.results[0].geometry.location;
    } else {
        console.log('could not locate coordinates for address: ' + address);
    }
}

export async function getPlaceID(address: string) {
    const response = await axios.get(`https://maps.googleapis.com/maps/api/geocode/json`, {
        params: {
            address: address,
            key: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
        },
    });
    if (response.status === 200) {
        console.log(response.data.results[0].place_id);
        return response.data.results[0].place_id;
    } else {
        console.log('could not locate coordinates');
    }
}
