import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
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
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const NavBar = () => {
    const navigate = useNavigate();

const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

useEffect(() => {
    const loggedIn = localStorage.getItem("isAdminLoggedIn") === "true";
    setIsAdminLoggedIn(loggedIn);
}, []);

    return (
        <nav className="bg-primary p-4 border-b-10 border-accent sticky z-50">
            <div className="flex items-center justify-between w-full">
                <div className="flex items-center justify-between">
                    <Link to="/">
                        <img
                            src="/logo.png"
                            alt="Hosital Logo"
                            className="h-20 w-auto cursor-pointer"/>
                    </Link>
                </div>
                <div>
                    <NavigationMenu className="ml-5">
                        <NavigationMenuList>
                            <NavigationMenuItem>
                                <NavigationMenuTrigger className="cursor-pointer text-base text-white"
                                                       onClick={() => navigate('/directory-info')}>Plan a Visit</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <NavigationMenuLink>Chestnut Hill</NavigationMenuLink>
                                    <NavigationMenuLink>Patriot Place</NavigationMenuLink>
                                    <NavigationMenuLink>Main Campus</NavigationMenuLink>
                                    <NavigationMenuLink>Faulkner</NavigationMenuLink>
                                </NavigationMenuContent>
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavigationMenuTrigger className="cursor-pointer text-base"
                                                       onClick={() => navigate('/directory')}>Navigation</NavigationMenuTrigger>
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavigationMenuTrigger className="cursor-pointer text-base"
                                                       onClick={() => navigate('/service-request')}>Service
                                    Requests</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <NavigationMenuLink className="cursor-pointer" onClick={() => navigate('/lang-form')}>Language
                                        Interpreter</NavigationMenuLink>
                                    <NavigationMenuLink className="cursor-pointer" onClick={() => navigate('/maintenance-form')}>Maintenance</NavigationMenuLink>
                                    <NavigationMenuLink className="cursor-pointer" onClick={() => navigate('/security-form')}>Security</NavigationMenuLink>
                                    <NavigationMenuLink className="cursor-pointer" onClick={() => navigate('/sanitation-form')}>Sanitation</NavigationMenuLink>
                                </NavigationMenuContent>
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavigationMenuTrigger className="cursor-pointer text-base"
                                                       onClick={() => navigate('/service-request-table')}>Service Request Log</NavigationMenuTrigger>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>

                {/*//search box component from ReadyMadeUI*/}
                <div className="bg-[#F2F2F2] flex px-5 py-3 rounded-md border-2 border-white overflow-hidden max-w-md mx-auto">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192.904 192.904" width="16px"
                         className="fill-[#122140] mr-3 rotate-90">
                        <path
                            d="m190.707 180.101-47.078-47.077c11.702-14.072 18.752-32.142 18.752-51.831C162.381 36.423 125.959 0 81.191 0 36.422 0 0 36.423 0 81.193c0 44.767 36.422 81.187 81.191 81.187 19.688 0 37.759-7.049 51.831-18.751l47.079 47.078a7.474 7.474 0 0 0 5.303 2.197 7.498 7.498 0 0 0 5.303-12.803zM15 81.193C15 44.694 44.693 15 81.191 15c36.497 0 66.189 29.694 66.189 66.193 0 36.496-29.692 66.187-66.189 66.187C44.693 147.38 15 117.689 15 81.193z">
                        </path>
                    </svg>
                    <input type="email"
                           placeholder="Search the Website"
                           className="w-full outline-none bg-transparent text-[#122140] text-sm"/>
                </div>

                {isAdminLoggedIn ? (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost"
                                    className="text-white bg-secondary px-3 py-2 flex flex-col justify-center items-center gap-[4px] h-10 w-10"
                                    aria-label="Settings Menu"
                            >
                                <div className="w-6 h-[2px] bg-white rounded" />
                                <div className="w-6 h-[2px] bg-white rounded" />
                                <div className="w-6 h-[2px] bg-white rounded" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Settings</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => navigate('/directory-admin')}>Directory</DropdownMenuItem>
                            <DropdownMenuItem>Preferences</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => {
                                localStorage.setItem("isAdminLoggedIn", "false");
                                setIsAdminLoggedIn(false);
                                navigate('/');
                            }}>Logout</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                ) : (
                    <Button className="bg-[#B8C6D9] text-[#FFFFFF] border-[#FFFFFF] rounded-full px-5 py-5"
                            onClick={() => navigate('/login')}>Login
                    </Button>

                    // <Button className="bg-secondary text-white border-white rounded-full px-5 py-2"
                    //         onClick={() => {
                    //             localStorage.setItem("isAdminLoggedIn", "true");
                    //             setIsAdminLoggedIn(true);
                    //             navigate('/');
                    //         }}>Login
                    //         </Button>
                )
                }
            </div>
        </nav>
    )
};

export default NavBar;
