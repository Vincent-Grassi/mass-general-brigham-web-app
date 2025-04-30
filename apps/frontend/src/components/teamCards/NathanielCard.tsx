import * as React from "react"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export function NathanielCard() {
    return (
        <Card className="w-[270px] transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.01]">
            <CardHeader className="flex items-center">
                <img src="/nathanielPic.png" alt="Profile Picture" className="w-16 h-16 rounded-full" />
                <div className="ml-4">
                <CardTitle>Nathaniel Powers</CardTitle>
                <CardDescription>Algorithms Engineer</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <p>I wrote a book on recursion… but you can’t put it down!</p>
            </CardContent>
        </Card>
    )
}
