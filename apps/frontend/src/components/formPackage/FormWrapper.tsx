import React from 'react';
import { useParams } from 'react-router-dom';
import ServiceRequestFormPage from "@/components/formPackage/FormConstruct.tsx";

const FormRouteWrapper: React.FC = () => {
    const { formType } = useParams<{ formType: string }>();

    if (!formType) {
        return <div className="p-8 text-center">No form type specified in the URL.</div>;
    }

    return <ServiceRequestFormPage formType={formType} />;
};

export default FormRouteWrapper;
