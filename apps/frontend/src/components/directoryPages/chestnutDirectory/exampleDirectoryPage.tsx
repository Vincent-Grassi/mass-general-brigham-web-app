import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import DirectoryPageHeader from '@/components/directoryPages/ui/DirectoryPageHeader.tsx'; // Assuming you have ShadCN table components

interface DepartmentInfo {
    floor: string;
    telephone: string;
    address: string;
}

interface DirectoryDepartmentDetailsProps {
    location: string;
    department: string;
}

const DefaultDirectoryPage: React.FC<DirectoryDepartmentDetailsProps> = ({
    location,
    department,
}) => {
    const [data, setData] = useState<DepartmentInfo | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDepartmentInfo = async () => {
            try {
                const response = await axios.get(
                    `${API_ROUTES.DIRECTORY_DETAILS}/${encodeURIComponent(location)}/${encodeURIComponent(department)}`
                );

                console.log('Fetched department info:', response.data);

                setData(response.data);
            } catch (err) {
                setError('Error fetching data');
                console.error(err);
            }
        };

        if (location && department) {
            fetchDepartmentInfo();
        }
    }, [location, department]);

    if (error) return <div className="text-center p-4 text-red-500">{error}</div>;

    if (!data) return <div className="text-center p-4 text-gray-500">No data available</div>;

    return (
        <DirectoryPageHeader
            location={location}
            department={department}
            address={data.address}
        ></DirectoryPageHeader>
    );
};

export default DefaultDirectoryPage;
