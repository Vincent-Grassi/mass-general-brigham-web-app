import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import ExampleButton from './ExampleButton.tsx';

// Component definition
const AssignedComponent = () => {

    const [data, setData] = useState(null);

    useEffect(() => {
        assigned();
    }, []);

    // Fetches the current score from the backend and updates the corresponding useStates
    async function assigned() {
        try {
            // Send a GET request to the backend at API_ROUTES.SCORE
            const res = await axios.get(API_ROUTES.ASSIGNED);
            console.log(res.data);
            setData(res.data);
            // HTTP 200 = OK (the request was successful)

            return res;
        }
        catch (e) {
            console.error("Error",e);
        }
    }


    return (
        <div>
            <h2>Hello world assigned</h2>
            {data && <pre>{JSON.stringify(data, null, 2)}</pre>}  {/* ✅ Show data if available */}
        </div>
    );
};


    // Sends a post request to update the score

export default AssignedComponent;
