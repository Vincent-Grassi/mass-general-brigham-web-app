import React from 'react';
import {useNavigate} from 'react-router-dom';
import {Button} from "@/components/ui/button.tsx";
// import {
//     NavigationMenu,
//     NavigationMenuContent,
//     NavigationMenuIndicator,
//     NavigationMenuItem,
//     NavigationMenuLink,
//     NavigationMenuList,
//     NavigationMenuTrigger,
//     NavigationMenuViewport,
// } from "@/components/ui/navigation-menu"




const NavBar = () => {
    const navigate = useNavigate();

    // return (
    //     <nav className="bg-[#033F73] p-15"></nav>
    //     <img className={}
    //
    //
    // );

    return (
        <nav className="bg-blue-200 text-white p-4">
            <div className="max-w-full w-full flex justify-between items-center overflow-x-auto">
                <div className="text-2xl font-semibold flex-shrink-0">
                    <img src="/hospital-logo.PNG" alt="Hospital Logo" className="h-20 w-auto" />
                </div>

                <div className="space-x-4 flex flex-wrap justify-end gap-2">
                    <Button className="cursor-pointer bg-blue-800 py-2 px-4 text-l h-16" onClick={() => navigate('/service-request')}>
                        Service Request Forms
                    </Button>
                    <Button className="cursor-pointer bg-blue-800 py-2 px-4 text-l h-16" onClick={() => navigate('/submitted-requests')}>
                        Submitted Service Requests
                    </Button>
                    <Button className="cursor-pointer bg-blue-800 py-2 px-8 text-l h-16" onClick={() => navigate('/directory')}>
                        Directory
                    </Button>
                    <Button className="cursor-pointer bg-blue-800 py-2 px-8 text-l h-16" onClick={() => navigate('/login')}>
                        Login
                    </Button>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;
