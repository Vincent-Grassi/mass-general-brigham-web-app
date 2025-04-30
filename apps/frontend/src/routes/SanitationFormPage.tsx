import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import SanitationRequestPage from '@/components/formPackage/SanitationForm.tsx';
import ProtectedRoute from '@/components/ProtectedRoutes.tsx';

const SanitationFormPage: () => JSX.Element = () => {
    return (
        <ProtectedRoute>
            <div
                style={{ backgroundImage: "url('/formBackground.png')", backgroundSize: "cover", backgroundPosition: "center" }}
                className="min-h-screen"
            >
                <div className="relative z-10 p-10">
                    {/*<h1 className="font-bold text-3xl pb-4">Sanitation Request Form</h1>*/}
                    {/*<h4>Nathaniel Powers and Craig Salois</h4>*/}
                    <SanitationRequestPage></SanitationRequestPage>
                    <Link to="/">
                        <Button>
                            ← Go Back
                        </Button>
                    </Link>
                </div>
            </div>
        </ProtectedRoute>
    );
};

export default SanitationFormPage;
