import React from 'react';
import { Link } from 'react-router-dom';
import ExampleComponent from '../components/ExampleComponent.tsx';

const ExamplePage = () => {
    return (
        <div className="p-10">
            <h1 className="font-bold text-xl pb-4">Example Page</h1>
            <Link to="/languageinterpreterform">Go to Form Page</Link>
            <ExampleComponent></ExampleComponent>
        </div>
    );
};

export default ExamplePage;
