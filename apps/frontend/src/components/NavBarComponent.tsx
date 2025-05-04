import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button.tsx';
import { useNavigate } from 'react-router-dom';
import { NavigateFunction } from 'react-router-dom';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth0 } from '@auth0/auth0-react';
import SearchBar from "@/components/SearchBar.tsx";
import { ShineBorder } from '@/components/ui/ShineBorder.tsx';
import {useAuth} from "@/components/AuthContext.tsx";
import {API_ROUTES} from "common/src/constants.ts";
import {FieldConfig} from "@/components/formPackage/FormBuilder.tsx";
import {ServiceRequest} from "@/components/formPackage/FormInterfaces.ts";
import axios from "axios";

const NavBar = () => {
    const navigate = useNavigate();
    const {isAuthenticated, logout} = useAuth();

    // 1) Add state for dynamic form types
    const [formTypes, setFormTypes] = useState<string[]>([]);

    // 2) Fetch all formType keys once on mount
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
        <nav className="bg-primary p-4 border-b-10 border-accent sticky z-50">
            <div className="flex items-center justify-between w-full">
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
                                    <NavigationMenuLink onClick={() => navigate('/chestnut-hill')}>
                                        Chestnut Hill
                                    </NavigationMenuLink>
                                    <NavigationMenuLink onClick={() => navigate('/patriot')}>
                                        Patriot Place
                                    </NavigationMenuLink>
                                    <NavigationMenuLink onClick={() => navigate('/faulkner')}>
                                        Faulkner
                                    </NavigationMenuLink>
                                    <NavigationMenuLink onClick={() => navigate('/main-campus')}>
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
                            </NavigationMenuItem>

                            <NavigationMenuItem>
                                <NavigationMenuTrigger
                                    className="cursor-pointer text-base"
                                    onClick={() => navigate('/service-request')}
                                >
                                    Service Requests
                                </NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <NavigationMenuLink
                                        className="cursor-pointer"
                                        onClick={() => navigate('/lang-form')}
                                    >
                                        Language Interpreter
                                    </NavigationMenuLink>
                                    <NavigationMenuLink
                                        className="cursor-pointer"
                                        onClick={() => navigate('/maintenance-form')}
                                    >
                                        Maintenance
                                    </NavigationMenuLink>
                                    <NavigationMenuLink
                                        className="cursor-pointer"
                                        onClick={() => navigate('/security-form')}
                                    >
                                        Security
                                    </NavigationMenuLink>
                                    <NavigationMenuLink
                                        className="cursor-pointer"
                                        onClick={() => navigate('/sanitation-form')}
                                    >
                                        Sanitation
                                    </NavigationMenuLink>
                                    <NavigationMenuLink
                                        className="cursor-pointer"
                                        onClick={() => navigate('/equipment-form')}
                                    >
                                        Equipment
                                    </NavigationMenuLink>
                                    <NavigationMenuLink
                                        className="cursor-pointer"
                                        onClick={() => navigate('/transport-form')}
                                    >
                                        Transport
                                    </NavigationMenuLink>
                                    <NavigationMenuLink
                                        className="cursor-pointer"
                                        onClick={() => navigate('/audio-visual-form')}
                                    >
                                        Audio/Visual
                                    </NavigationMenuLink>
                                    <NavigationMenuLink
                                        className="cursor-pointer"
                                        onClick={() => navigate('/test-form')}
                                    >
                                        Test Form
                                    </NavigationMenuLink>
                                    <NavigationMenuLink
                                        className="cursor-pointer"
                                        onClick={() => navigate('/ui-created-form')}
                                    >
                                        Create Form Stuff through ui
                                    </NavigationMenuLink>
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
                                </NavigationMenuContent>
                            </NavigationMenuItem>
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

                <SearchBar />

                {/* Auth Button */}
                <div className="ml-6">
                    {isAuthenticated ? (
                        <Button
                            className="bg-[#B8C6D9] text-[#FFFFFF] border-[#FFFFFF] rounded-full px-5 py-5"
                            onClick={() =>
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
                                navigate("./login")} // Goes to login page
                        >
                            Log In
                        </Button>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default NavBar;
