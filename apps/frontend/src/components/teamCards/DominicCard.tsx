import * as React from "react"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export function DominicCard() {
    return (
        <Card className="w-[270px] transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.01]">
            <CardHeader className="flex items-center">
                <img src="/dominicPic.png" alt="Profile Picture" className="w-16 h-16 rounded-full" />
                <div className="ml-4">
                <CardTitle>Dominic DiPofi</CardTitle>
                <CardDescription>Documentation Analyst</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <p>Why do Java developers wear glasses? Because they don’t see sharp.</p>
            </CardContent>
        </Card>
    )
}
