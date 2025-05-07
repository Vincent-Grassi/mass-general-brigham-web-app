import { useState } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';
import { Button } from '@/components/ui/button.tsx';

// Component definition
const DirectoryComponent = ({ location }: { location: string }) => {
    const [showFileInput, setShowFileInput] = useState(false);
    const [file, setFile] = useState<File | null>(null);

    const handleExport = () => {
        window.location.href = `${API_ROUTES.DIRECTORY_EXPORT}/${location}`;
    };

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
        <div className="px-6 space-y-10">
            <div className="grid grid-cols-2 gap-10">
                {/* Export Button */}
                <div className="flex flex-col items-center">
                    <div className="bg-white rounded-xl shadow-md border-4 border-primary p-12 flex flex-col items-center">
                        <img
                            src="/export-icon.png"
                            alt="Export Icon"
                            className={`w-auto h-25 border-secondary ${
                                !location ? 'opacity-50 grayscale' : ''
                            }`}
                        />
                        <Button
                            // className="cursor-pointer mt-8 px-9 py-5" onClick={handleExport}>
                            // Export Directory
                            onClick={handleExport}
                            disabled={!location}
                            className={`mt-8 px-9 py-5 ${
                                !location ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                        >
                            Export Directory
                        </Button>
                    </div>
                </div>

                {/* Import Section */}
                <div className="flex flex-col items-center">
                    <div className="bg-white rounded-xl shadow-md border-4 border-primary p-12 flex flex-col items-center">
                        <img
                            src="/import-icon.png"
                            alt="Import Icon"
                            className={`w-auto h-25 border-secondary ${
                                !location ? 'opacity-50 grayscale' : ''
                            }`}
                        />
                        <Button
                            onClick={() => setShowFileInput(true)}
                            disabled={!location}
                            className={`mt-8 px-9 py-5 ${!location ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                            Import Directory
                            {/*//     className="cursor-pointer mt-8 px-9 py-5"*/}
                            {/*//     onClick={() => setShowFileInput(true)}*/}
                            {/*// >*/}
                            {/*//     Import Directory*/}
                        </Button>
                    </div>
                </div>
            </div>

            {/* File Input */}
            {showFileInput && (
                <div className="flex flex-col items-center space-y-4">
                    <input
                        type="file"
                        onChange={handleFileChange}
                        className="w-full max-w-md text-base bg-white text-gray-500 border border-gray-300 rounded-lg cursor-pointer focus:outline-none"
                    />
                    <Button className="cursor-pointer px-9 py-5"
                            onClick={handleFileUpload}>
                        Upload File
                    </Button>
                </div>
            )}
        </div>

        // <div className="p-6 space-y-4 bg-white border-10 border-secondary rounded-xl shadow-lg w-[60%] mx-auto">
        //     {/*<div className="p-6 space-y-4 bg-white rounded-xl shadow-lg w-[60%]">*/}
        //     {/* Export Button */}
        //     <Button
        //         className="cursor-pointer"
        //         onClick={handleExport}
        //     >
        //         Export Directory
        //     </Button>
        //
        //     {/* Import Toggle Button */}
        //     <Button
        //         className="cursor-pointer"
        //         onClick={() => setShowFileInput(!showFileInput)}
        //     >
        //         {showFileInput ? 'Cancel Import' : 'Import Directory'}
        //     </Button>
        //
        //     {showFileInput && (
        //         <div className="space-y-4 mt-4">
        //             <input
        //                 type="file"
        //                 onChange={handleFileChange}
        //                 className="block w-full text-sm text-gray-500 border border-gray-300 rounded-lg cursor-pointer focus:outline-none"
        //             />
        //             <Button
        //                 className="cursor-pointer"
        //                 onClick={handleFileUpload}
        //             >
        //                 Upload File
        //             </Button>
        //         </div>
        //     )}
        // </div>
    );
};

export default DirectoryComponent;