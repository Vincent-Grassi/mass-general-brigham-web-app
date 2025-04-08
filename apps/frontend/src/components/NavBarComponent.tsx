import React from 'react';
import {Button} from "@/components/ui/button.tsx";
import { useNavigate } from 'react-router-dom';

const NavBar = () => {
    const navigate = useNavigate();

    return (
        <nav className="bg-blue-200 text-white p-4">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
                <div className="text-2xl font-semibold">
                    <img src="/hospital-logo.PNG" alt="Hospital Logo" className="h-20 w-auto ml-[-150px]" />
                </div>

                <div className="space-x-4">
                    <Button className="cursor-pointer bg-blue-800 py-2 px-4 text-xl h-16" onClick={() => navigate('/service-request')}>
                        Service Request Forms
                    </Button>
                    <Button className="cursor-pointer bg-blue-800 py-2 px-4 text-xl h-16" onClick={() => navigate('/directory')}>
                        Directory
                    </Button>
                    <Button className="cursor-pointer bg-blue-800 py-2 px-4 text-xl h-16" onClick={() => navigate('/login')}>
                        Login
                    </Button>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;
