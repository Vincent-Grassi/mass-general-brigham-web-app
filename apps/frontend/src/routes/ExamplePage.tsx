import React from 'react';
import { Link } from 'react-router-dom';
import ExampleComponent from '../components/ExampleComponent.tsx';

const ExamplePage = () => {
    return (
        <div className="bg-blue-50 min-h-screen">
            {/* Banner Image */}
            <header className="relative">
                <img
                    src="/hospital-logo.PNG" // Correct image path
                    alt="Hospital Banner"
                    className="w-[50%] h-auto object-cover" // Adjust as needed for image size and positioning
                />
            </header>

            <div className="mt-8 p-10">
                <ExampleComponent />

                {/* Link to the Form Page */}
                <div className="mt-8 text-center">
                    <Link to="/form" className="text-blue-500 hover:underline">
                        Go to Form Page
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ExamplePage;