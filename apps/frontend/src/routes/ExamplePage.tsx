import React from 'react';
import { Link } from 'react-router-dom';
import ExampleComponent from '../components/ExampleComponent.tsx';

const ExamplePage = () => {
    return (
        <div className="bg-blue-50 min-h-screen">
            {/* Banner Image */}
            <header className="relative">
                <img
                    src="/hospital-logo.PNG"
                    alt="Hospital Banner"
                    className="w-[60%] h-auto object-cover"
                />
            </header>


                {/* Link to the Form Page */}
                <div className="mt-8 text-center">
                    <Link to="/form" className="text-blue-500 hover:underline">
                        Go to Form Page
                    </Link>
                </div>
            </div>
    );
};

export default ExamplePage;
