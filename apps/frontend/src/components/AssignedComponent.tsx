import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import ExampleButton from './ExampleButton.tsx';

// Component definition
const AssignedComponent = () => {

    useEffect(() => {
        assigned();
    }, []);

    // Fetches the current score from the backend and updates the corresponding useStates
    async function assigned() {
        try {
            // Send a GET request to the backend at API_ROUTES.SCORE
            const res = await axios.get(API_ROUTES.ASSIGNED);
            console.log(res);
            // HTTP 200 = OK (the request was successful)
        }
        catch (e) {}
    }

    return (
        <>Hello world assigned</>
    )
};


    // Sends a post request to update the score

export default AssignedComponent;
