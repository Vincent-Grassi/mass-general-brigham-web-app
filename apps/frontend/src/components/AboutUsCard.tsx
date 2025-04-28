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

const AboutUsCard:() => JSX.Element = () => {
    const navigate: NavigateFunction = useNavigate();
    return(
        <Card className="ml-5">
            <CardHeader>
                <CardTitle>Contact the App Developers</CardTitle>
                <CardDescription>Have a question? We can help. Contact us!</CardDescription>
            </CardHeader>
            <CardContent>
                <CardContent>
                    <img
                        src="/meet-the-team.png"
                        alt="Meet the Team Photo"
                        className="w-full h-auto object-cover"
                    />
                </CardContent>
            </CardContent>
            <CardFooter>
                <Button className="flex justify-items-end" onClick={() => navigate('/about-us')}>Contact Us </Button>
            </CardFooter>
        </Card>
    )
}

export default AboutUsCard;