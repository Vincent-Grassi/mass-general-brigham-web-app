import * as React from "react"

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export function JacobCard() {
    return (
        <Card className="w-[270px]">
            <CardHeader className="flex items-center">
                <img src="/Chestnut.svg" alt="Profile Picture" className="w-16 h-16 rounded-full" />
                <div className="ml-4">
                <CardTitle>Jacob Curtis</CardTitle>
                <CardDescription>Co-lead Software Engineer</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <p> Hi</p>
            </CardContent>
        </Card>
    )
}
