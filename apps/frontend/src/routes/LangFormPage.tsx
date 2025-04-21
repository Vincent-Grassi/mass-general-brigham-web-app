import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import LanguageInterpreterRequestPage from "@/components/formPackage/LangaugeInterpreterForm.tsx";

const LangFormPage = () => {
    return (
        <div className="p-10">
            {/*<h1 className="font-bold text-3xl pb-4">Interpreter Request Form</h1>*/}
            <LanguageInterpreterRequestPage></LanguageInterpreterRequestPage>
            <Link to="/">
                <Button className="inline-flex items-center text-md font-bold border-1 border-black bg-white text-black">← Go Back
                </Button>
            </Link>
        </div>
    );
};

export default LangFormPage;
