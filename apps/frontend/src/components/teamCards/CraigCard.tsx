import * as React from "react"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export function CraigCard() {
    return (
        <Card className="w-[270px] transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.01]">
            <CardHeader className="flex items-center">
                <img src="/craigPic.png" alt="Profile Picture" className="w-16 h-16 rounded-full" />
                <div className="ml-4">
                <CardTitle>Craig Salois</CardTitle>
                <CardDescription>Back-end Engineer</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <p>I’m not a great coder, but I’m pretty good at Java — I mean, I always Java lot of fun!</p>
            </CardContent>
        </Card>
    )
}
