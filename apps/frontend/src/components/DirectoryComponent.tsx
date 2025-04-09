import { useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import { Button } from '@/components/ui/button.tsx';

// Component definition
const DirectoryComponent = ({ location }: { location: string }) => {

    const [showFileInput, setShowFileInput] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [departmentData, setDepartmentData] = useState<any>(null); //Add state for department data
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);


    const handleExport = () => {
        window.location.href = `${API_ROUTES.DIRECTORY_EXPORT}/${location}`;
    }

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files) {
            setFile(event.target.files[0]);
        }
    };

    const handleFileUpload = async () => {
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        try {
            await axios.post(`${API_ROUTES.DIRECTORY_IMPORT}/${location}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            alert('File uploaded successfully');
            setShowFileInput(false);
        } catch (error) {
            console.error('Error uploading file:', error);
            alert('Error uploading file');
        }
    };

    return (
        <div className="p-6 space-y-4 bg-white rounded-lg shadow-lg w-[60%] mx-auto mt-8">
            {/* Export Button */}
            <Button
                className="cursor-pointer bg-blue-800 hover:bg-blue-900 text-white w-full"
                onClick={handleExport}
            >
                Export Directory
            </Button>

            {/* Import Toggle Button */}
            <Button
                className="cursor-pointer bg-blue-800 hover:bg-blue-900 text-white w-full"
                onClick={() => setShowFileInput(!showFileInput)}
            >
                {showFileInput ? 'Cancel Import' : 'Import Directory'}
            </Button>
            
            {showFileInput && (
                <div className="space-y-4 mt-4">
                    <input
                        type="file"
                        onChange={handleFileChange}
                        className="block w-full text-sm text-gray-500 border border-gray-300 rounded-lg cursor-pointer focus:outline-none"
                    />
                    <Button
                        className="cursor-pointer bg-blue-800 hover:bg-blue-900 text-white w-full"
                        onClick={handleFileUpload}
                    >
                        Upload File
                    </Button>
                </div>
            )}
        </div>
    );
};

export default DirectoryComponent;
