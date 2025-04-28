import * as React from "react"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export function KaitoCard() {
    return (
        <Card className="w-[270px] transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.01]">
            <CardHeader className="flex items-center">
                <img src="/kaitoPic.png" alt="Profile Picture" className="w-16 h-16 rounded-full" />
                <div className="ml-4">
                <CardTitle>Kaito Tabor</CardTitle>
                <CardDescription>Co-lead Software Engineer</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <p>I can't trust my code, it’s always full of exceptions!</p>
            </CardContent>
        </Card>
    )
}
