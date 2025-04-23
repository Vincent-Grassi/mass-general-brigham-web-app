import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import SanitationRequestPage from "@/components/formPackage/SanitationForm.tsx";
import ProtectedRoute from '@/components/ProtectedRoutes.tsx'

const SanitationFormPage = () => {
    return (
        <ProtectedRoute>
            <div className="p-10">
                {/*<h1 className="font-bold text-3xl pb-4">Sanitation Request Form</h1>*/}
                {/*<h4>Nathaniel Powers and Craig Salois</h4>*/}
                <SanitationRequestPage></SanitationRequestPage>
                <Link to="/">
                    <Button className="inline-flex items-center text-md font-bold border-1 border-black bg-white text-black">← Go Back
                    </Button>
                </Link>
            </div>
        </ProtectedRoute>
    );
};

export default SanitationFormPage;