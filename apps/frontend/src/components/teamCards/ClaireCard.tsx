import * as React from "react"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

export function ClaireCard() {
    return (
        <Card className="w-[270px] transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 hover:scale-[1.01]">
            <CardHeader className="flex items-center">
                <img src="/clairePic.png" alt="Profile Picture" className="w-16 h-16 rounded-full" />
                <div className="ml-4">
                <CardTitle>Claire Desrosiers</CardTitle>
                <CardDescription>Product Owner and Front-end Engineer</CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <p>Why did the computer go to therapy? It had too many bytes of emotional baggage.</p>
            </CardContent>
        </Card>
    )
}
