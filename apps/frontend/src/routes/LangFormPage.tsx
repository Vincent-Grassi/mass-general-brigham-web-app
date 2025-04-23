import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import LanguageInterpreterRequestPage from "@/components/formPackage/LangaugeInterpreterForm.tsx";
import ProtectedRoute from '@/components/ProtectedRoutes.tsx'

const LangFormPage = () => {
    return (
        <ProtectedRoute>
            <div className="p-10 bg-gradient-to-t from-secondary via-white to-secondary">
            <div className="relative z-10 p-10">
                {/*<h1 className="font-bold text-3xl pb-4">Interpreter Request Form</h1>*/}
                <LanguageInterpreterRequestPage></LanguageInterpreterRequestPage>
                <Link to="/">
                    <Button className="inline-flex items-center text-md font-bold border-1 border-black bg-white text-black">← Go Back
                    </Button>
                </Link>
            </div>
        </div>
        </ProtectedRoute>
    );
};

export default LangFormPage;
