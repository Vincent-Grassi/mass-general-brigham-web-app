import * as React from "react"

import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button";

export function Static20PatriotDirCard() {
    return (
        <Card className="w-[320px] shadow-md rounded-2xl overflow-hidden flex flex-col transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.01]">
        <img
                src="/20PatriotPlacePic.jpg"
                alt="20 Patriot Place"
                className="w-full h-36 object-cover"
            />
            <div className="p-4 flex flex-col flex-1">
                <CardHeader className="p-0">
                    <CardTitle className="text-lg">Mass General Brigham Healthcare Center</CardTitle>
                    <CardDescription>
                        20 Patriot Place <br/>
                        Foxborough, MA 03025 <br/>
                        866-378-9164
                    </CardDescription>
                </CardHeader>

                <CardFooter className="p-0 pt-4 mt-auto">
                    <Button asChild>
                        <a href="/directory-info">Learn More</a>
                    </Button>
                </CardFooter>
            </div>
        </Card>
    )
}
