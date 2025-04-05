import React from 'react'
import DirectoryComponent from "@/components/DirectoryComponent.tsx";
import EmployeeComponent from "../components/EmployeeComponent.tsx";
import AssignedComponent from "../components/AssignedComponent.tsx";

const DirectoryPage = () => {
    return(
        <div className="p-10">
            <h1>Hello Directory</h1>
            <DirectoryComponent></DirectoryComponent>
        </div>
    );
};

export default DirectoryPage;