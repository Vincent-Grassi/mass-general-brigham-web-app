import { GoogleMap, LoadScript, MarkerF, InfoWindow, DirectionsRenderer,DirectionsService} from '@react-google-maps/api';
import {getCoordinate,  getPlaceID} from "@/components/backend/addressToCordinate.ts";
import {useEffect, useState} from "react";


const address = "850 Boylston St, Chestnut Hill, MA 02467";
const cords = await getCoordinate(address);
const placeid= await getPlaceID(address);
const origin = "100 Institute Rd, Worcester, MA 01609"
const origincords = await getCoordinate(origin);







export const MapDisplay = () => {
    const [currentLocation, setCurrentLocation] = useState<{lat:number, lng:number}>({
        lat: origincords.latitude,
        lng: origincords.longitude,
    });
    const [count, setCount] = useState(0);


    const [directions, setDirections] = useState<google.maps.DirectionsResult| null>(null);
    const [directionRenderer, setDirectionRenderer] = useState<google.maps.DirectionsRenderer | null>(null);

    useEffect(() => {
        const watch = navigator.geolocation.watchPosition( (position) => {
            const newlocation = {lat:position.coords.latitude, lng:position.coords.longitude};
            setCurrentLocation({
                    lat: newlocation.lat,
                    lng: newlocation.lng,
                });
            if (!window.google) return;
            console.log("hi again");



            const directionsService = new google.maps.DirectionsService();
            directionsService.route(
                {
                    origin: newlocation,
                    destination: cords,
                    travelMode: google.maps.TravelMode.DRIVING
                }, (result, status) => {
                    setDirections(result);
                    console.log("results", result);
                }
            )
                console.log(position.coords.latitude, position.coords.longitude);
            } , (err) => {
                console.log(err);
            }, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
            }
        )

        return () => {
            navigator.geolocation.clearWatch(watch)
        }
    },[]);

    function loadin() {
        console.log("hi");
        if (!window.google) return;
        console.log("hi again");




    };
    return (
        <LoadScript  googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY} onLoad={loadin}>
            <GoogleMap mapContainerStyle={{ width: '600px', height: '400px' }} center= {cords} zoom={12}>
                {/*<MarkerF position={cords}></MarkerF>*/}
                <MarkerF position={currentLocation}/>
                {directions && <DirectionsRenderer directions={directions} />}

                <InfoWindow position={cords}>
                    <div>
                        <h2>Brigham & Women's Hospital</h2>
                        <p>850 Boylston St, Chestnut Hill, MA 02467</p>
                    </div>
                </InfoWindow>
            </GoogleMap>
        </LoadScript>
    )
}
