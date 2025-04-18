import * as React from "react"

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button";

export function Static22PatriotDirCard() {
    return (
        <Card className="w-[320px] shadow-md rounded-2xl overflow-hidden flex flex-col transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.01]">
        <img
                src="/22PatriotPlacePic.jpg"
                alt="22 Patriot"
                className="w-full h-36 object-cover"
            />
            <div className="p-4 flex flex-col flex-1">
                <CardHeader className="p-0">
                    <CardTitle className="text-lg">22 Patriot</CardTitle>
                    <CardDescription>Visit us at 22 Patriot Place</CardDescription>
                </CardHeader>

                <CardContent className="p-0 pt-2 text-sm text-muted-foreground flex-grow">
                    [Insert desc]
                </CardContent>

                <CardFooter className="p-0 pt-4 mt-auto">
                    <Button asChild>
                        <a href="/chestnut-hill">Learn More</a>
                    </Button>
                </CardFooter>
            </div>
        </Card>
    )
}
