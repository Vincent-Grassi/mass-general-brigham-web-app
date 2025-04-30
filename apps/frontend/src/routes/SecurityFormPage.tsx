import React from 'react';
import { Link } from 'react-router-dom';
import SecurityRequestPage from '@/components/formPackage/SecurityForm.tsx';
import { Button } from '@/components/ui/button';
import ProtectedRoute from '@/components/ProtectedRoutes.tsx';

const SecurityFormPage: () => JSX.Element = () => {
    return (
        <ProtectedRoute>
            <div
                style={{ backgroundImage: "url('/formBackground.png')", backgroundSize: "cover", backgroundPosition: "center" }}
                className="min-h-screen"
            >
                <div className="relative z-10 p-10">
                    {/*<h1 className="font-bold text-3xl pb-4">Security Request Form</h1>*/}
                    {/*<h4>Claire Desrosiers and Vincent Grassi</h4>*/}
                    <SecurityRequestPage></SecurityRequestPage>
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

export default SecurityFormPage;
