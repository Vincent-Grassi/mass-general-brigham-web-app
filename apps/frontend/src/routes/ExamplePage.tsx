import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button.tsx';  // Make sure this import path is correct

const ExamplePage = () => {
    const navigate = useNavigate();

    return (
        <div className="bg-blue-50 min-h-screen">
        </div>
    );
};

export default ExamplePage;
