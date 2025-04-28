import React from 'react';
import { useNavigate } from 'react-router-dom';
import { NavigateFunction } from 'react-router-dom';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardFooter,
    CardTitle,
} from "@/components/ui/card"
import {Button} from "@/components/ui/button";

const CreditsCard:() => JSX.Element = () => {
    const navigate: NavigateFunction = useNavigate();
    return(
        <Card>
            <CardHeader>
                <CardTitle>Take a Look at Our Credits Page</CardTitle>
                <CardDescription>Interested about of website? Visit our credits page to learn more and view all of the software tools, libraries, and frameworks that our website has incorporated.</CardDescription>
            </CardHeader>
            <CardContent>
                <img
                    src="/shadcn-logo.png"
                    alt="Shadcn Logo"
                    className="w-full h-36 object-cover"
                />
            </CardContent>
            <CardContent>
                <img
                    src="/tailwindcss-logo.png"
                    alt="Tailwindcss Logo"
                    className="w-full h-36 object-cover"
                />
            </CardContent>
            <CardFooter>
                <Button onClick={() => navigate('/about-us')}>View Credits</Button>
            </CardFooter>
        </Card>
    )
}

export default CreditsCard;


