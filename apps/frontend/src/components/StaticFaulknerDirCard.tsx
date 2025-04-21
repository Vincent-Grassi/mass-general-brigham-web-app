import * as React from "react"

import {
    Card,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button";

export function StaticFaulknerDirCard() {
    return (
        <Card className="w-[320px] shadow-md rounded-2xl overflow-hidden flex flex-col transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.01]">
        <img
                src="/faulknerPic.jpg"
                alt="Faulkner Hospital"
                className="w-full h-36 object-cover"
            />
            <div className="p-4 flex flex-col flex-1">
                <CardHeader className="p-0">
                    <CardTitle className="text-lg">Brigham and Women's Faulkner Hospital</CardTitle>
                    <CardDescription>
                        1153 Centre Street <br/>
                        Jamaica Plain, MA 02130 <br/>
                        619-983-7000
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
