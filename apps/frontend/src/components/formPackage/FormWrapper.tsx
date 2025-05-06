import React from 'react';
import {Link, useParams} from 'react-router-dom';
import ServiceRequestFormPage from "@/components/formPackage/FormConstruct.tsx";
import ProtectedRoute from "@/components/ProtectedRoutes.tsx";
import {Button} from "@/components/ui/button.tsx";

const FormRouteWrapper: React.FC = () => {
    const { formType } = useParams<{ formType: string }>();

    // If formType does not exist
    if (!formType) {
        return <div className="p-8 text-center">No form type specified in the URL.</div>;
    }

    // Returns the service request form based on the formType which is passed into the PageRoutes to create a different route for each page
    return (
        <ProtectedRoute>
            <div
                style={{ backgroundImage: "url('/formBackground.png')", backgroundSize: "cover", backgroundPosition: "center" }}
                className="min-h-screen"
            >
                <div className="relative z-10 p-10">
                    <ServiceRequestFormPage formType={formType} />
                    <div className="mt-6">
                        <Link to="/">
                            <Button>← Go Back</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
};

export default FormRouteWrapper;
