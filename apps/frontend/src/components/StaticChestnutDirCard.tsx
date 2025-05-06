import * as React from 'react';

import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {useNavigate} from "react-router-dom";

export function StaticChestnutDirCard() {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate('/chestnut-hill');
    };
    return (
        <Card className="group w-[350px] transition-all duration-300 shadow-md rounded-2xl overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-1">
            <img
                src="/chestnuthillPic.jpg"
                alt="Chestnut Hill"
                className="w-full h-36 object-cover"
            />
            <div className="p-4 flex flex-col flex-1">
                <CardHeader className="p-0">
                    <CardTitle className="text-lg">
                        Mass General Brigham Healthcare Center at Chestnut Hill
                    </CardTitle>
                    <CardDescription>
                        850 Boylston Street <br />
                        Chestnut Hill, MA 02467 <br />
                        800-294-9999
                    </CardDescription>
                </CardHeader>

                <CardFooter className="p-0 pt-4 mt-auto">
                    <Button asChild>
                        <a onClick={handleClick} >Learn More</a>
                    </Button>
                </CardFooter>
            </div>
        </Card>
    );
}
