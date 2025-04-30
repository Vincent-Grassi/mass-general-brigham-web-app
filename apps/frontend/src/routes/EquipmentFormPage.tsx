import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import EquipmentRequestPage from '@/components/formPackage/EquipmentForm.tsx';
import ProtectedRoute from '@/components/ProtectedRoutes.tsx';

const EquipmentFormPage = () => {
    return (
        <ProtectedRoute>
            <div
                style={{ backgroundImage: "url('/formBackground.png')", backgroundSize: "cover", backgroundPosition: "center" }}
                className="min-h-screen"
            >
                <div className="relative z-10 p-10">
                    <EquipmentRequestPage></EquipmentRequestPage>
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

export default EquipmentFormPage;
