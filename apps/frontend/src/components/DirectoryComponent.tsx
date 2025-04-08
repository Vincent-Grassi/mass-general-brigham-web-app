
import { useEffect, useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import ExampleButton from './ExampleButton.tsx';

// Component definition
const DirectoryComponent = ({ location }: { location: string }) => {

    const [showFileInput, setShowFileInput] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [departmentData, setDepartmentData] = useState<any>(null); //Add state for department data
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);


    const handleExport = () => {
        // Now dynamically append the location to the export URL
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
            setShowFileInput(false); // Close the file input after upload
        } catch (error) {
            console.error('Error uploading file:', error);
            alert('Error uploading file');
        }
    };

    return (
        <div>
            <button onClick={handleExport}>Export Directory</button>
            <br />
            <button onClick={() => setShowFileInput(!showFileInput)}>
                {showFileInput ? 'Cancel Import' : 'Import Directory'}
            </button>

            {showFileInput && (
                <div>
                    <input
                        type="file"
                        onChange={handleFileChange}
                    />
                    <br />
                    <button onClick={handleFileUpload}>Upload File</button>
                </div>
            )}
        </div>
    );
};

export default DirectoryComponent;