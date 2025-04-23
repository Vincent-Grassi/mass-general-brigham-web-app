import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import DirectoryPageHeader from '@/components/directoryPages/ui/DirectoryPageHeader.tsx';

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

    const capitalizeLocation = (location: string) => {
        return location.charAt(0).toUpperCase() + location.slice(1);
    }

    return (
        <div className="p-6 text-[#033F73] space-y-8">
            <DirectoryPageHeader
                location={capitalizeLocation(location)}
                department={department}
                address={data.address}
                phoneNumber={data.telephone}
                floor={data.floor}
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col items-center">
                    <img
                        src="/genericDoctor.jpg"
                        alt="Example doctor"
                        className="rounded-md object-cover w-full h-auto max-w-xs"
                    />
                    <p className="text-sm text-center mt-2">Meet with our experienced doctors</p>
                </div>

                <div className="md:col-span-2 space-y-4 text-base leading-relaxed">
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                    <p>
                        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                        Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="md:col-span-2 space-y-4 text-base leading-relaxed">
                    <p>
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
                    </p>
                    <p>
                        Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                    </p>
                </div>

                <div className="flex flex-col items-center">
                    <img
                        src="/genericHospital.jpg"
                        alt="Generic Hospital Hallway"
                        className="rounded-md object-cover w-full h-auto max-w-xs"
                    />
                    <p className="text-sm text-center mt-2">Vist us at the hospital</p>
                </div>
            </div>
        </div>
    );
};

export default DefaultDirectoryPage;
