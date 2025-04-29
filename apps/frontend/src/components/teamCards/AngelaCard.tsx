import * as React from "react"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export function AngelaCard() {
    return (
        <Card className="w-[270px] transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.01]">
            <CardHeader className="flex items-center">
                <img src="/angelaPic.png" alt="Profile Picture" className="w-16 h-16 rounded-full" />
                <div className="ml-4">
                <CardTitle>Angela Long</CardTitle>
                <CardDescription>Front-end Engineer</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <p>I told my computer I needed a break, and now it won’t stop sending me Kit-Kats.</p>
            </CardContent>
        </Card>
    )
}
