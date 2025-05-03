import React from 'react';
import { Link } from 'react-router-dom';
import ProtectedRoute from "@/components/ProtectedRoutes.tsx";
import ServiceRequestFormPage from "@/components/formPackage/FormConstruct.tsx";
import {Button} from "@/components/ui/button.tsx";
import CreateForm from "@/components/CreateForm.tsx";

const CreateFormPage: React.FC = () => {
    return (
        <ProtectedRoute>
            <div
                style={{ backgroundImage: "url('/formBackground.png')", backgroundSize: "cover", backgroundPosition: "center" }}
                className="min-h-screen"
            >
                <div className="relative z-10 p-10">
                    <CreateForm />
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

export default CreateFormPage;