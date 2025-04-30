import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import ProtectedRoute from '@/components/ProtectedRoutes.tsx';
import TransportRequestPage from '@/components/formPackage/TransportForm.tsx';

const TransportFormPage = () => {
    return (
        <ProtectedRoute>
            <div
                style={{ backgroundImage: "url('/formBackground.png')", backgroundSize: "cover", backgroundPosition: "center" }}
                className="min-h-screen"
            >
                <div className="relative z-10 p-10">
                    <TransportRequestPage></TransportRequestPage>
                    <Link to="/">
                        <Button className="inline-flex items-center text-md font-bold border-1 border-black bg-white text-black">
                            ← Go Back
                        </Button>
                    </Link>
                </div>
            </div>
        </ProtectedRoute>
    );
};

export default TransportFormPage;
