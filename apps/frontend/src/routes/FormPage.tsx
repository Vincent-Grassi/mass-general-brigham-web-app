import React from 'react';
import { Link } from 'react-router-dom';
import ExampleComponent from '../components/ExampleComponent.tsx';
import LangForm from '../components/LangForm.tsx';

const FormPage = () => {
    return (
        <div className="p-10">
            <h1 className="font-bold text-xl pb-4">Example Page</h1>
            <Link to="/">Go to Example Page</Link>
            <LangForm></LangForm>
        </div>
    );
};

export default FormPage;
