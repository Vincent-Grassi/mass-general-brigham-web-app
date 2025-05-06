import React from 'react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button.tsx';
import { useNavigate } from 'react-router-dom';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import SearchBar from "@/components/SearchBar.tsx";
import {useAuth} from "@/components/AuthContext.tsx";
import {API_ROUTES} from "common/src/constants.ts";
import axios from "axios";

const NavBar = () => {
    const navigate = useNavigate();
    const { isAuthenticated, logout, isAdmin } = useAuth();

    // Stores and sets the data pulled from the backend about the formType
    const [formTypes, setFormTypes] = useState<string[]>([]);

    // Pulls from backend to set the navbar dropdown for service request types
    useEffect(() => {
        axios
            .get<{ formType: string }[]>(API_ROUTES.FORM_CONSTRUCTOR)
            .then(({ data }) => {
                const unique = Array.from(new Set(data.map(d => d.formType)));
                setFormTypes(unique);
            })
            .catch(err => console.error('Failed to load form types:', err));
    }, []);

    return (
        <nav className="bg-primary p-4 border-b-10 border-accent sticky z-1000">
            <div className="flex items-center justify-between w-full">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center justify-between">
                        <Link to="/">
                            <img
                                src="/logo-symbol.png"
                                alt="Hosital Logo"
                                className="h-20 w-auto cursor-pointer"
                            />
                        </Link>
                    </div>

                    {/* Navigation Menu */}
                    <div>
                        <NavigationMenu className="ml-5">
                            <NavigationMenuList>
                                <NavigationMenuItem>
                                    <NavigationMenuTrigger
                                        className="cursor-pointer text-base text-white"
                                        onClick={() => navigate('/directory-info')}
                                    >
                                        Plan a Visit
                                    </NavigationMenuTrigger>
                                    <NavigationMenuContent>
                                        <NavigationMenuLink
                                            onClick={() => navigate('/chestnut-hill')}
                                        >
                                            Chestnut Hill
                                        </NavigationMenuLink>
                                        <NavigationMenuLink onClick={() => navigate('/patriot')}>
                                            Patriot Place
                                        </NavigationMenuLink>
                                        <NavigationMenuLink onClick={() => navigate('/faulkner')}>
                                            Faulkner
                                        </NavigationMenuLink>
                                        <NavigationMenuLink
                                            onClick={() => navigate('/main-campus')}
                                        >
                                            Main Campus
                                        </NavigationMenuLink>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>

                                <NavigationMenuItem>
                                    <NavigationMenuTrigger
                                        className="cursor-pointer text-base"
                                        onClick={() => navigate('/directory')}
                                    >
                                        Navigation
                                    </NavigationMenuTrigger>
                                    {isAdmin && (
                                    <NavigationMenuContent>
                                        <NavigationMenuLink
                                            className="cursor-pointer"
                                            onClick={() => navigate('/map-editor')}
                                        >
                                            Map Editor
                                        </NavigationMenuLink>
                                        <NavigationMenuLink
                                            className="cursor-pointer"
                                            onClick={() => navigate('/directory-admin')}
                                        >
                                            Directory Admin
                                        </NavigationMenuLink>
                                    </NavigationMenuContent>
                                        )}
                                </NavigationMenuItem>
                                {isAuthenticated && (
                                    <>
                                        <NavigationMenuItem>
                                            <NavigationMenuTrigger
                                                className="cursor-pointer text-base"
                                                onClick={() => navigate('/service-request')}
                                            >
                                                Service Requests
                                            </NavigationMenuTrigger>
                                            <NavigationMenuContent>
                                                {formTypes.map(ft => (
                                                    <NavigationMenuLink
                                                        key={ft}
                                                        className="cursor-pointer"
                                                        onClick={() => navigate(`/forms/${ft}`)}
                                                    >
                                                        {ft.charAt(0).toUpperCase() + ft.slice(1)} Form
                                                    </NavigationMenuLink>
                                                ))}
                                            </NavigationMenuContent>
                                        </NavigationMenuItem>
                                        <NavigationMenuItem>
                                            <NavigationMenuTrigger
                                                className="cursor-pointer text-base"
                                                onClick={() => navigate('/service-request-table')}
                                            >
                                                Service Request Log
                                            </NavigationMenuTrigger>
                                            <NavigationMenuContent>
                                                <NavigationMenuLink onClick={() => navigate('/service-request-table')}>
                                                    Table
                                                </NavigationMenuLink>
                                                <NavigationMenuLink onClick={() => navigate('/statistics')}>
                                                    Statistics
                                                </NavigationMenuLink>
                                                {isAdmin && (
                                                    <NavigationMenuLink
                                                        className="cursor-pointer"
                                                        onClick={() => navigate('/ui-created-form')}
                                                    >
                                                        Create Service Request Type
                                                    </NavigationMenuLink>
                                                )}
                                            </NavigationMenuContent>
                                        </NavigationMenuItem>
                                        <NavigationMenuItem>
                                            <NavigationMenuTrigger
                                                className="cursor-pointer text-base"
                                                onClick={() => navigate('/chat-room')}
                                            >
                                                Chat
                                            </NavigationMenuTrigger>
                                        </NavigationMenuItem>
                                    </>
                                )}

                            <NavigationMenuItem>
                                <NavigationMenuTrigger
                                    className="cursor-pointer text-base"
                                    onClick={() => navigate('/about-us')}
                                >
                                    Learn More
                                </NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <NavigationMenuLink onClick={() => navigate('/about-us')}>
                                        About Us
                                    </NavigationMenuLink>
                                    <NavigationMenuLink onClick={() => navigate('/credits')}>
                                        Credits
                                    </NavigationMenuLink>
                                </NavigationMenuContent>
                            </NavigationMenuItem>

                        </NavigationMenuList>
                    </NavigationMenu>
                </div>
                </div>

                <div className="flex items-center justify-between">
                    <SearchBar />

                    {/* Auth Button */}
                    <div className="ml-6">
                        {isAuthenticated ? (
                            <Button
                                className="bg-[#B8C6D9] text-[#FFFFFF] border-[#FFFFFF] rounded-full px-5 py-5"
                                onClick={
                                    () =>
                                        // logout({ logoutParams: { returnTo: window.location.origin } })
                                        logout() // Uses JWT authentication now from AuthContext, resets token to null
                                }
                            >
                                Log Out
                            </Button>
                        ) : (
                            <Button
                                className="bg-[#B8C6D9] text-[#FFFFFF] border-[#FFFFFF] rounded-full px-5 py-5"
                                onClick={() =>
                                    //     loginWithRedirect({
                                    //         appState: {
                                    //             returnTo: location.pathname,
                                    //         },
                                    //     })
                                    // }
                                    navigate('./login')
                                } // Goes to login page
                            >
                                Log In
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default NavBar;
