import React from 'react';
import EmployeeComponent from '../components/EmployeeComponent.tsx';

const EmployeePage: () => JSX.Element = () => {
    return (
        <div className="p-10">
            <h1>Hello Employee</h1>
            <EmployeeComponent></EmployeeComponent>
        </div>
    );
};

export default EmployeePage;
