import React from 'react';
import { ServiceRequestGrid } from '@/components/ServiceRequestKanban.tsx';

const ServiceRequestPage = () => {
    return (
        <div className="p-10">
            <h1 className="font-bold text-center text-5xl pb-8 text-[#122140] ">
                Service Requests
            </h1>
            {/*<Link to="/form" className="inline-flex flex-col items-center">*/}
            {/*    <img src="/form.png"*/}
            {/*         alt="Interpreter Request Form"*/}
            {/*         className="w-60 h-auto cursor-pointer border-5 pt-5 pb-5*/}
            {/*         shadow-lg hover:shadow-lg hover:shadow-gray-400 transform hover:scale-105 transition: all duration-300 mb-3 " />*/}
            {/*    <span className="font-semibold text-lg text-black hover:underline">Language Interpreter Form</span>*/}
            {/*</Link>*/}
            <ServiceRequestGrid></ServiceRequestGrid>
        </div>
    );
};

export default ServiceRequestPage;
