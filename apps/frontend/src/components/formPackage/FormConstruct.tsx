'use client';

import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { FieldConfig, FormBuilder } from '@/components/formPackage/FormBuilder.tsx';
import { ServiceRequest } from './FormInterfaces.ts';
import { commonSchema, commonDefaults } from '@/components/formPackage/CommonForm.tsx';
import { API_ROUTES } from 'common/src/constants.ts';
import { z } from 'zod';
import type { ZodSchema } from 'zod';
import ConfirmDialog from "@/components/formPackage/ConfirmDialog.tsx";

// Extends the form Schema with the specific fields from extendedFormData
const serviceRequestSchema = commonSchema
    .extend({
        formType: z.string(),
        extendedFormData: z.unknown(),
    })
    .passthrough();

// Uses fields from the common form to in the newly consturcted form
const staticDefaults = {
    ...commonDefaults,
    formType: '',
    extendedFormData: {},
} as const;

// Prop just holding the formType data
interface ServiceRequestFormPageProps {
    formType: string;
}

/**
 * Constructs the Service Request form based on the formType and pulls in data about extra fields to add to the form
 * @param formType a string from ServiceRequestFormPageProps
 * @constructor creates a from based on the common form and extended data found in formTyep
 */
export default function ServiceRequestFormPage({ formType }: ServiceRequestFormPageProps) {
    const [specificFields, setSpecificFields] = useState<FieldConfig<ServiceRequest>[]>([]); // Sets fields from database FormConstructor table
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        axios
            .get<{ formType: string; formFields: FieldConfig<ServiceRequest>[] }>(
                `${API_ROUTES.FORM_CONSTRUCTOR}/${formType}`
            )
            .then((res) => setSpecificFields(res.data.formFields))
            .catch((err) => console.error('Failed to load form fields:', err))
            .finally(() => setLoading(false));
    }, [formType]);

    // Form submission handler
    const onSubmit = useCallback(
        async (values: ServiceRequest) => {
            const {
                department,
                roomNum,
                requestTime,
                comments,
                status,
                priority,
                hospital,
                employeeID,
                assigneeID,
                formType: _unused,
                extendedFormData: _unused2,
                ...dynamicAnswers
            } = values;
            // Puts the form data into a payload suitable for backend
            const payload: ServiceRequest = {
                department,
                roomNum,
                requestTime,
                comments,
                status,
                priority,
                hospital,
                employeeID,
                assigneeID,
                formType,
                extendedFormData: dynamicAnswers as JSON, // takes from ui as json
            };
            // Sends post to backend to update service request table
            try {
                await axios.post(API_ROUTES.SERVICE_REQUEST, payload);
                console.log('Form successfully submitted!');
            } catch (err) {
                console.error('Submit failed:', err);
            }
        },
        [formType]
    );

    if (loading) {
        return <div>Loading form…</div>;
    }

    // returns form after fetch
    return (
        <div className="p-8 bg-white rounded-lg border border-gray-300 shadow-md max-w-xl mx-auto">
            <h1 className="text-2xl font-bold pt-3 text-primary text-center">{formType} Request</h1>
            {/*now passed dynamic fields from create form */}
            <FormBuilder<ServiceRequest>
                schema={serviceRequestSchema as ZodSchema<ServiceRequest>}
                defaultValues={{ ...staticDefaults, formType }}
                specificFields={specificFields}
                onSubmit={onSubmit}
                renderConfirmDialog={({ open, values, onConfirm, onCancel }) => {
                    if (!values) return null;
                    return (
                        <ConfirmDialog
                            open={open}
                            selectedServiceRequest={values}
                            onConfirm={onConfirm}
                            onCancel={onCancel}
                        />
                    );
                }}
            />
        </div>
    );
}

