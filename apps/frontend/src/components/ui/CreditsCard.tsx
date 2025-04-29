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
        <Card className="w-70">
            <CardHeader>
                <CardTitle>Visit Our Credits Page</CardTitle>
                <CardDescription>Interested about the website? <br/>
                    Learn more about how it was built and what was used.</CardDescription>
            </CardHeader>
            <CardContent>
                <img
                    src="/shadcn-logo.png"
                    alt="Shadcn Logo"
                    className="w-50 h-25 object-cover"
                />
            </CardContent>
            <CardContent>
                <img
                    src="/tailwindcss-logo.png"
                    alt="Tailwindcss Logo"
                    className="w-50 h-20 object-cover"
                />
            </CardContent>
            <CardFooter className="flex justify-end">
                <Button onClick={() => navigate('/about-us')}>View Credits</Button>
            </CardFooter>
        </Card>
    )
}

export default CreditsCard;


