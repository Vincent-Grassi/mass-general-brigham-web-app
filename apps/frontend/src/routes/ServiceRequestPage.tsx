import React from 'react';
import { Link } from 'react-router-dom';
import ExampleComponent from '../components/ExampleComponent.tsx';

const ServiceRequestPage = () => {
    return (
        <div className="p-10">
            <h1 className="font-bold text-center text-5xl pb-8">Service Requests</h1>
            <Link to="/lang-form" className="inline-flex flex-col items-center">
                <img src="/form.png"
                     alt="Interpreter Request Form"
                     className="w-60 h-auto cursor-pointer border-5 pt-5 pb-5
                     shadow-lg hover:shadow-lg hover:shadow-gray-400 transform hover:scale-105 transition: all duration-300 mb-3 " />
                <span className="font-semibold text-lg text-black hover:underline">Language Interpreter Form</span>
            </Link>
            <Link to="/security-form" className="inline-flex flex-col items-center">
                <img src="/form.png"
                     alt="Security Request Form"
                     className="w-60 h-auto cursor-pointer border-5 pt-5 pb-5
                     shadow-lg hover:shadow-lg hover:shadow-gray-400 transform hover:scale-105 transition: all duration-300 mb-3 " />
                <span className="font-semibold text-lg text-black hover:underline">Security Interpreter Form</span>
            </Link>
            <Link to="/maintenance-form" className="inline-flex flex-col items-center">
                <img src="/form.png"
                     alt="Maintenance Request Form"
                     className="w-60 h-auto cursor-pointer border-5 pt-5 pb-5
                     shadow-lg hover:shadow-lg hover:shadow-gray-400 transform hover:scale-105 transition: all duration-300 mb-3 " />
                <span className="font-semibold text-lg text-black hover:underline">Maintenance Request Form</span>
            </Link>
        </div>
    );
};

export default ServiceRequestPage;