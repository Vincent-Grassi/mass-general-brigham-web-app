import * as React from 'react';

import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export function AppointmentCard() {
    return (
        <Card className="group w-[350px] transition-all duration-300 shadow-md overflow-hidden items-center flex flex-col hover:shadow-xl hover:-translate-y-1">
            <img
                src="/appointment-icon.png"
                alt="Appoinment Calendar Icon"
                className="w-60 h-auto"
            />
            <div className="p-4 flex flex-col flex-1">
                <CardDescription className="text-black text-lg font-bold text-start pb-1 pl-3">
                    Schedule An Appointment
                </CardDescription>
                <CardDescription className="text-start pl-3">
                    Make a phone call to one of our locations to schedule an appointment with us!
                </CardDescription>
                <CardFooter></CardFooter>
            </div>
        </Card>
    );
}