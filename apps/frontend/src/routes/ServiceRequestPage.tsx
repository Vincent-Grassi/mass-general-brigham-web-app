import React from 'react';
import { ServiceRequestGrid } from '@/components/ServiceRequestKanban.tsx';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import ProtectedRoute from '@/components/ProtectedRoutes.tsx';

const ServiceRequestPage: () => JSX.Element = () => {
    return (
        <div
            style={{ backgroundImage: "url('/formBackground.png')", backgroundSize: "cover", backgroundPosition: "center" }}
            className="min-h-screen"
        >
        <ProtectedRoute>
            <div className="p-10">
                <h1 className="font-bold text-center text-6xl pt-3 pb-3 mb-12 text-[#033f73] ">Service Request</h1>
                <ServiceRequestGrid></ServiceRequestGrid>
            </div>
        </ProtectedRoute>
        </div>
    );
};

export default ServiceRequestPage;
