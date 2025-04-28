import React from 'react';
import { ServiceRequestGrid } from '@/components/ServiceRequestKanban.tsx';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import ProtectedRoute from '@/components/ProtectedRoutes.tsx';

const ServiceRequestPage: () => JSX.Element = () => {
    return (
        <ProtectedRoute>
            <div className="p-10">
                <Card className="border-4 border-[#033F73]">
                    <CardHeader>
                        <h1 className="font-bold text-center text-5xl pt-3 pb-3 text-[#122140] ">
                            Service Requests
                        </h1>
                    </CardHeader>
                    <CardContent>
                        <ServiceRequestGrid></ServiceRequestGrid>
                    </CardContent>
                </Card>
            </div>
        </ProtectedRoute>
    );
};

export default ServiceRequestPage;
