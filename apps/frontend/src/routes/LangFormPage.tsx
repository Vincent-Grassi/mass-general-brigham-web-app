import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import LanguageInterpreterRequestPage from '@/components/formPackage/LangaugeInterpreterForm.tsx';
import ProtectedRoute from '@/components/ProtectedRoutes.tsx';

const LangFormPage: () => JSX.Element = () => {
    return (
        <ProtectedRoute>
            <div
                style={{ backgroundImage: "url('/formBackground.png')", backgroundSize: "cover", backgroundPosition: "center" }}
                className="min-h-screen"
            >
                <div className="relative z-10 p-10">
                    <LanguageInterpreterRequestPage></LanguageInterpreterRequestPage>
                    <Link to="/">
                        <Button>
                            ← Go Back
                        </Button>
                    </Link>
                </div>
            </div>
        </ProtectedRoute>
    )
        ;
};

export default LangFormPage;
