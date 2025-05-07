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
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const CreditsCard: () => JSX.Element = () => {
    const navigate: NavigateFunction = useNavigate();
    return (
        <Card className="w-70 h-92">
            <CardHeader>
                <CardTitle>Visit Our Credits Page</CardTitle>
                <CardDescription>
                    Interested about the website? <br />
                    Learn more about how it was built and what was used.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col">
                <img
                    src="/shadcn-logo.png"
                    alt="Shadcn Logo"
                    className="w-50 h-25 -mt-4 object-cover"
                />
                <img
                    src="/tailwindcss-logo.png"
                    alt="Tailwindcss Logo"
                    className="w-50 h-25 -mt-2 object-cover"
                />
            </CardContent>
            <CardFooter className="flex justify-end ml-33 -mt-6">
                <Button onClick={() => navigate('/credits')}>View Credits</Button>
            </CardFooter>
        </Card>
    );
};

export default CreditsCard;
