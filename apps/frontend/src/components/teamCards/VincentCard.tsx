import * as React from "react"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export function VincentCard() {
    return (
        <Card className="w-[270px] transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.01]">
            <CardHeader className="flex items-center">
                <img src="/vincentPic.png" alt="Profile Picture" className="w-16 h-16 rounded-full" />
                <div className="ml-4">
                <CardTitle>Vincent Grassi</CardTitle>
                <CardDescription>SCRUM Master and Back-end Engineer</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <p>A function walks into a bar, but it can’t return.</p>
            </CardContent>
        </Card>
    )
}
