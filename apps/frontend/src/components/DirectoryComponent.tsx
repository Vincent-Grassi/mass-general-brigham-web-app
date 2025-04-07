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

    const handleExport = () =>{
        window.location.href = API_ROUTES.DIRECTORY_EXPORT;
    }

    return (
        <div>
            <h2>Directory</h2>

            {/* Table displaying the directory data */}
            <table>
                <thead>
                <tr>
                    <th>Physician Group</th>
                    <th>Services</th>
                    <th>Floor</th>
                    <th>Room Number</th>
                    <th>Telephone</th>
                    <th>Address</th>
                </tr>
                </thead>
                <tbody>
                {data.map((row: any) => (
                    <tr key={row.id}>
                        <td>{row.physicianGroup}</td>
                        <td>{row.services}</td>
                        <td>{row.floor}</td>
                        <td>{row.roomNumber}</td>
                        <td>{row.telephone}</td>
                        <td>{row.address}</td>
                    </tr>
                ))}
                </tbody>
            </table>

            {/* Button to export CSV */}
            <button onClick={handleExport}>Export CSV</button>
        </div>
    );
};


// Sends a post request to update the score

export default DirectoryComponent;