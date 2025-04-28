import React from 'react';
import AssignedComponent from '../components/AssignedComponent.tsx';

const AssignedPage: () => JSX.Element = () => {
    return (
        <div className="p-10">
            <h1>Hello Assigned</h1>
            <AssignedComponent></AssignedComponent>
        </div>
    );
};

export default AssignedPage;
