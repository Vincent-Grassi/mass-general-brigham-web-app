import React, { useState } from 'react';
import { Button } from '@/components/ui/button.tsx';
import { useNavigate } from 'react-router-dom';

const NavBar = () => {
    const navigate = useNavigate();

    return (
        <nav className="bg-blue-200 text-white p-4">
            <div className="max-w-full w-full flex justify-between items-center relative">
                <div className="text-2xl font-semibold flex-shrink-0">
                    <img src="/hospital-logo.PNG" alt="Hospital Logo" className="h-20 w-auto" />
                </div>

                <div className="space-x-4 flex flex-wrap justify-end gap-2">
                    <Button
                        className="cursor-pointer bg-blue-800 py-2 px-4 text-l h-16"
                        onClick={() => navigate('/service-request')}
                    >
                        Service Request Forms
                    </Button>
                    <Button
                        className="cursor-pointer bg-blue-800 py-2 px-4 text-l h-16"
                        onClick={() => navigate('/submitted-requests')}
                    >
                        Submitted Service Requests
                    </Button>
                    <div className="relative group">
                        <Button
                            className="cursor-pointer bg-blue-800 py-2 px-8 text-l h-16"
                            onClick={() => navigate('/directory')}
                        >
                            Directory
                        </Button>
                        <div className="absolute z-10 hidden group-hover:block bg-transparent text-black mt-1 py-2 w-48 rounded shadow-lg">
                            <Button onClick={() => navigate('/directory-info')}>
                                Directory Information
                            </Button>
                            <Button onClick={() => navigate('/directory-admin')}>
                                Directory Admin
                            </Button>
                            <Button onClick={() => navigate('/directory')}>Directory Map</Button>
                        </div>
                    </div>
                    <Button
                        className="cursor-pointer bg-blue-800 py-2 px-8 text-l h-16"
                        onClick={() => navigate('/login')}
                    >
                        Login
                    </Button>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;
