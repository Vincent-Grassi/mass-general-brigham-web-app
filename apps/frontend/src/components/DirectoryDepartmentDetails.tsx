/*
import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts'; // Adjust the import path as needed

interface DepartmentInfo {
    services: string;
    floor: string;
    telephone: string;
    address: string;
}

interface DirectoryDepartmentDetailsProps {
    location: string;
    department: string;
}

const DirectoryDepartmentDetails: React.FC<DirectoryDepartmentDetailsProps> = ({ location, department }) => {
    const [data, setData] = useState<DepartmentInfo | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDepartmentInfo = async () => {
            try {
                // Using the API_ROUTES constant to make the request
                const response = await axios.get(`${API_ROUTES.DIRECTORY_DETAILS}/${location}/${department}`);
                setData(response.data); // Set the fetched data
            } catch (err) {
                setError('Error fetching data');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchDepartmentInfo();
    }, [location, department]); // Re-fetch when location or department changes

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;
    if (!data) return <div>No data available</div>;

    return (
        <div className="container mx-auto p-4">
            <table className="min-w-full table-auto border-collapse">
                <thead>
                <tr>
                    <th className="px-4 py-2 border-b text-left">Services</th>
                    <th className="px-4 py-2 border-b text-left">Floor</th>
                    <th className="px-4 py-2 border-b text-left">Telephone</th>
                    <th className="px-4 py-2 border-b text-left">Address</th>
                </tr>
                </thead>
                <tbody>
                <tr>
                    <td className="px-4 py-2 border-b">{data.services}</td>
                    <td className="px-4 py-2 border-b">{data.floor}</td>
                    <td className="px-4 py-2 border-b">{data.telephone}</td>
                    <td className="px-4 py-2 border-b">{data.address}</td>
                </tr>
                </tbody>
            </table>
        </div>
    );
};

export default DirectoryDepartmentDetails;

 */
import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts'; // Adjust the import path as needed
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'; // Assuming you have ShadCN table components

interface DepartmentInfo {
    floor: string;
    telephone: string;
    address: string;
}

interface DirectoryDepartmentDetailsProps {
    location: string;
    department: string;
}

const DirectoryDepartmentDetails: React.FC<DirectoryDepartmentDetailsProps> = ({
    location,
    department,
}) => {
    const [data, setData] = useState<DepartmentInfo | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch department information when location or department changes
    // useEffect(() => {
    //     const fetchDepartmentInfo = async () => {
    //         try {
    //             // Make the API request
    //             const res = await fetch(
    //                 `${API_ROUTES.DIRECTORY_DETAILS}/${encodeURIComponent(location)}/${encodeURIComponent(department)}`
    //             );
    //
    //             const response = JSON.parse(await res.json());
    //
    //             // Log the response data to ensure it matches your expectations
    //             console.log('Fetched department info:', response.data);
    //
    //             // Assuming the API response structure is correct
    //             setData(response.data);
    //         } catch (err) {
    //             setError('Error fetching data');
    //             console.error(err);
    //         } finally {
    //             setLoading(false);
    //         }
    //     };
    //
    //     // Only fetch if location and department are available
    //     if (location && department) {
    //         fetchDepartmentInfo();
    //     }
    // }, [location, department]);
    useEffect(() => {
        const fetchDepartmentInfo = async () => {
            try {
                const response = await axios.get(
                    `${API_ROUTES.DIRECTORY_DETAILS}/${encodeURIComponent(location)}/${encodeURIComponent(department)}`
                );

                console.log('Fetched department info:', response.data);
                setData(response.data); // Assuming the API returns { floor, telephone, address }
            } catch (err) {
                setError('Error fetching data');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        if (location && department) {
            fetchDepartmentInfo();
        }
    }, [location, department]);

    // Loading state
    //if (loading) return <div className="text-center p-4">Loading...</div>;

    // Error state
    if (error) return <div className="text-center p-4 text-red-500">{error}</div>;

    // If no data, show a message
    if (!data) return <div className="text-center p-4 text-gray-500">No data available</div>;

    // Display the department info in a table
    return (
        <div className="container mx-auto p-6">
            <Table className="w-full max-w-screen-xl table-auto border border-gray-290 rounded-lg shadow-md">
                <TableHeader>
                    <TableRow>
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-900 w-[200px]">
                            Floor
                        </TableHead>
                        <TableHead className="px-6 py-3 text-left text-sm font-semibold text-gray-900 w-[200px]">
                            Telephone
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                        <TableCell
                            className="px-6 py-4 text-sm text-gray-700"
                            style={{ whiteSpace: 'pre-line' }}
                        >
                            {data.floor}
                        </TableCell>
                        <TableCell
                            className="px-6 py-4 text-sm text-gray-700"
                            style={{ whiteSpace: 'pre-line' }}
                        >
                            {data.telephone}
                        </TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    );
};

export default DirectoryDepartmentDetails;
