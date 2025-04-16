import React from 'react';
import { Link } from 'react-router-dom';
import ExampleComponent from '../components/ExampleComponent.tsx';
import LangForm from '../components/LangForm.tsx';
import { Button } from '@/components/ui/button';

const LangFormPage = () => {
    return (
        <div className="p-10">
            {/*<h1 className="font-bold text-3xl pb-4">Interpreter Request Form</h1>*/}
            <LangForm></LangForm>
            <Link to="/">
                <Button className="inline-flex items-center text-md font-bold border-1 border-black bg-white text-black">← Go Back
                </Button>
            </Link>
        </div>
    );
};

export default LangFormPage;
