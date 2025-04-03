import React from 'react';
import { Link } from 'react-router-dom';
import ExampleComponent from '../components/ExampleComponent.tsx';

const HomePage = () => {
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
                <Link to="/languageinterpreterform">Service Requests</Link>
            </div>
            </div>

    );
};

export default HomePage;