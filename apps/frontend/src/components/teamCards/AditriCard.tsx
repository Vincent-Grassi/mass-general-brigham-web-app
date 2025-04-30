import * as React from "react"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export function AditriCard() {
    return (
        <Card className="w-[270px] transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.01]">
        <CardHeader className="flex items-center">
                <img src="/aditriPic.png" alt="Profile Picture" className="w-16 h-16 rounded-full" />
                <div className="ml-4">
                <CardTitle>Aditri Thakur</CardTitle>
                <CardDescription>Assistant Software Engineer</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <p>Why do programmers prefer dark mode? Because the light attracts bugs!</p>
            </CardContent>
        </Card>
    )
}
