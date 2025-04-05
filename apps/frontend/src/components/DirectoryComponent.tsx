import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import ExampleButton from './ExampleButton.tsx';

// Component definition
const DirectoryComponent = () => {

    const [data, setData] = useState([]);

    useEffect(() => {
        directory();
    }, []);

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



    return (
        <div>
            <h2>Hello world employee</h2>
            {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
        </div>
    );
};


// Sends a post request to update the score

export default DirectoryComponent;