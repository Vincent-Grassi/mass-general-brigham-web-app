import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import EquipmentRequestPage from '@/components/formPackage/EquipmentForm.tsx';
import ProtectedRoute from '@/components/ProtectedRoutes.tsx';
import MaintenanceRequestPage from '@/components/formPackage/MaintenanceForm.tsx';

const EquipmentFormPage = () => {
    return (
        <ProtectedRoute>
            <div className="p-10 bg-gradient-to-t from-secondary via-white to-secondary">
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
