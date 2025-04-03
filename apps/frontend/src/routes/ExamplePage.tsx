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
            <div className="p-10">
                <h1 className="font-bold text-xl pb-4">Example Page</h1>
                <Link to="/languageinterpreterform">Go to Form Page</Link>
                <ExampleComponent></ExampleComponent>
            </div>
            </div>

    );
};

export default ExamplePage;
