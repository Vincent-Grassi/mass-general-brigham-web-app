import * as React from "react"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export function ZahraCard() {
    return (
        <Card className="w-[270px] transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.01]">
            <CardHeader className="flex items-center">
                <img src="/zahraPic.png" alt="Profile Picture" className="w-16 h-16 rounded-full" />
                <div className="ml-4">
                <CardTitle>Zahra Karim</CardTitle>
                <CardDescription>Project Manager</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <p>Arrays are like clothes: they only fit in the right order.</p>
            </CardContent>
        </Card>
    )
}
