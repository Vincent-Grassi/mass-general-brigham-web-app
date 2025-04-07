
import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import ExampleButton from './ExampleButton.tsx';

/*
// Component definition
const DirectoryComponent = () => {

    const [data, setData] = useState([]);

    /*
    useEffect(() => {
        directory();
    }, []);

    /*
    // Fetches the current score from the backend and updates the corresponding useStates
    async function directory() {
        try {
            // Send a GET request to the backend at API_ROUTES.SCORE
            const res = await axios.get(API_ROUTES.DIRECTORY);
            //console.log(res.data);
            setData(res.data);
            // HTTP 200 = OK (the request was successful)
        }
        catch (e) {
            console.error("Error",e);
        }
    }

     */

// Component definition
const DirectoryComponent = ({ location }: { location: string }) => {

    const handleExport = () => {
        // Now dynamically append the location to the export URL
        window.location.href = `${API_ROUTES.DIRECTORY_EXPORT}/${location}`;
    }

    return (
        <div>
            <button onClick={handleExport}>Export Directory</button>
            <br />
            <button>Import Directory</button>
        </div>
    );
};

export default DirectoryComponent;