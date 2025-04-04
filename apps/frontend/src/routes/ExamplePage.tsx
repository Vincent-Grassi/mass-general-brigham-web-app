import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button.tsx';

const ExamplePage = () => {
    const navigate = useNavigate();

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
                <br />
                <Button className={'cursor-pointer'} onClick={() => navigate('/form')}>
                    <p>Go to Form Page</p>
                </Button>
                <br />
                <Button className={'cursor-pointer'} onClick={() => navigate('/directory')}>
                    <p>Directory</p>
                </Button>
                <br />
                <Button className={'cursor-pointer'} onClick={() => navigate('/login')}>
                    <p>Login Page</p>
                </Button>
                <br />
            </div>
        </div>
    );
};

export default ExamplePage;
