import React from 'react';
import { ServiceRequestGrid } from '@/components/ServiceRequestKanban.tsx';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import ProtectedRoute from '@/components/ProtectedRoutes.tsx'

const ServiceRequestPage = () => {
    return (

    <ProtectedRoute>
        <div className="p-10">
            <Card className="border-4 border-[#033F73]">
                <CardHeader>
                    <h1 className="font-bold text-center text-5xl pt-5 pb-5 text-[#122140] ">
                        Service Requests
                    </h1>
                </CardHeader>
                <CardContent>
                    <ServiceRequestGrid></ServiceRequestGrid>
                </CardContent>
            </Card>
            {/*<Link to="/form" className="inline-flex flex-col items-center">*/}
            {/*    <img src="/form.png"*/}
            {/*         alt="Interpreter Request Form"*/}
            {/*         className="w-60 h-auto cursor-pointer border-5 pt-5 pb-5*/}
            {/*         shadow-lg hover:shadow-lg hover:shadow-gray-400 transform hover:scale-105 transition: all duration-300 mb-3 " />*/}
            {/*    <span className="font-semibold text-lg text-black hover:underline">Language Interpreter Form</span>*/}
            {/*</Link>*/}
        </div>
    </ProtectedRoute>
    );
};

export default ServiceRequestPage;
