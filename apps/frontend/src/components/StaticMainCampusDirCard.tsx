import * as React from 'react';

import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {useNavigate} from "react-router-dom";

export function StaticMainCampusDirCard(): JSX.Element {
    const navigate = useNavigate();
    const handleClick = () => {
        navigate('/main-campus');
    };
    return (
        <Card className="group w-[350px] transition-all duration-300 shadow-md rounded-2xl overflow-hidden flex flex-col hover:shadow-xl hover:-translate-y-1">
            <img src="/mainCampusPic.jpg" alt="Main Campus" className="w-full h-36 object-cover" />
            <div className="p-4 flex flex-col flex-1">
                <CardHeader className="p-0">
                    <CardTitle className="text-lg">Brigham and Women's Main Campus</CardTitle>
                    <CardDescription>
                        75 Francis Street <br />
                        Boston, MA 02115 <br />
                        617-732-5500
                    </CardDescription>
                </CardHeader>

                <CardFooter className="p-0 pt-4 mt-auto">
                    <Button asChild>
                        <a onClick={handleClick}>Learn More</a>
                    </Button>
                </CardFooter>
            </div>
        </Card>
    );
}
