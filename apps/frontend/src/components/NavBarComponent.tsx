import React from 'react';
import {Button} from "@/components/ui/button.tsx";
import {useNavigate} from 'react-router-dom';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuIndicator,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    NavigationMenuViewport,
} from "@/components/ui/navigation-menu"
import { Link } from 'react-router-dom';

const NavBar = () => {
    const navigate = useNavigate();

    return (
        <nav className="bg-[#033F73] p-3.5 border-b-10 border-accent">
            <div className="flex items-center justify-between w-full">
                <div className="flex items-center justify-between">
                    <a href="/ExamplePage">
                    <img
                    src="/logo.png"
                    alt="Hosital Logo"
                    className="h-18 w-auto cursor-pointer"/>
                    </a>
                </div>
                <div>
                    <NavigationMenu>
                        <NavigationMenuList>
                            <NavigationMenuItem>
                                <NavigationMenuTrigger className="cursor-pointer">Locations</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <NavigationMenuLink>Chestnut Hill</NavigationMenuLink>
                                    <NavigationMenuLink>Patriot Place</NavigationMenuLink>
                                    <NavigationMenuLink>Main Campus</NavigationMenuLink>
                                    <NavigationMenuLink>Faulkner</NavigationMenuLink>
                                </NavigationMenuContent>
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavigationMenuTrigger className="cursor-pointer" onClick={() => navigate('/directory')}>Directory</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                </NavigationMenuContent>
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavigationMenuTrigger className="cursor-pointer" onClick={() => navigate('/directory')}>Navigation</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                </NavigationMenuContent>
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavigationMenuTrigger className="cursor-pointer" onClick={() => navigate('/service-request')}>Service Requests</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <NavigationMenuLink>Language Interpreter</NavigationMenuLink>
                                    <NavigationMenuLink>Maintenance</NavigationMenuLink>
                                    <NavigationMenuLink>Security</NavigationMenuLink>
                                    <NavigationMenuLink>Sanitation</NavigationMenuLink>
                                    <NavigationMenuLink  onClick={() => navigate('/submitted-requests')}>Submitted Service Requests</NavigationMenuLink>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                <Button className="bg-[#B8C6D9] text-[#FFFFFF] border-[#FFFFFF] rounded-full" onClick={() => navigate('/login')}>Login ></Button>
            </div>
        </nav>
    )
};

export default NavBar;
