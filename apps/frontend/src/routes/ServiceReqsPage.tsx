import React from 'react';
import ServiceReqsComponent from '../components/ServiceReqsComponent.tsx';

const ServiceReqsPage = () => {
    return (
        <div className="p-10">
            <h1 className="text-center font-bold text-4xl">Submitted Service Requests</h1>
            <br />
            <ServiceReqsComponent />
        </div>
    );
};

export default ServiceReqsPage;
