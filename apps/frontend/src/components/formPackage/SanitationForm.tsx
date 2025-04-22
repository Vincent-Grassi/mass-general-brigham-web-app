'use client';
import * as z from 'zod'
import { useCallback } from 'react';
import {FieldConfig, FormBuilder} from "@/components/formPackage/FormBuilder.tsx";
import type { Sanitation } from './FormInterfaces.ts';
import {commonSchema, commonDefaults} from "@/components/formPackage/CommonForm.tsx";
import ConfirmDialog from '@/components/formPackage/ConfirmDialog.tsx';
import {API_ROUTES} from "common/src/constants.ts";
import axios from "axios";

// Sanitation schema with specific fields
export const sanitationSchema = commonSchema.extend({
    sanitationType:  z.string().min(1),
    description:     z.string().min(1),
})

// Combined schema with Sanitation and common fields
export type SanitationFormValues = z.infer<typeof sanitationSchema>
export const sanitationDefaults: Partial<SanitationFormValues> = {
    ...commonDefaults,
    sanitationType:  '',
    description: '',
}

// Specific fields regarding Sanitation Form, uses FieldConfig to create the form elements
export const sanitationFields: FieldConfig<SanitationFormValues>[] = [
    {
        type: 'radio',
        name: 'sanitationType',
        label: 'Sanitation Type',
        options: [
            ['Routine Room Clean', 'Room-Clean'],
            ['Surface Disinfection', 'Disinfection'],
            ['Biohazard Removal', 'Human-Waste'],
            ['Trash Removal', 'Trash-Removal'],
            ['General Cleanup', 'General-Cleanup'],
        ],
    },
    { type: 'input', name: 'description',     label: 'Description' },
]

/**
 * Creates a payload that can be passed into ConfirmDialog and SubmitSanitationRequest
 * @param values zod schema that holds the form values
 */
function buildSanitationPayload(values: SanitationFormValues): Sanitation {
    return {
        serviceReq: {
            roomNum:     Number(values.roomNum),
            employeeID:  values.employeeID,
            requestTime: new Date(values.requestTime),
            comments:    values.comments,
            priority:    values.priority,
            status:      values.status,
            department:  values.department,
            hospital:    values.hospital,
        },
        sanitationType: values.sanitationType,
        description:    values.description,
    };
}

/**
 * Submits a Sanitation request with the form values
 * @param request is a Sanitation interface that passes the values
 */
export async function submitSanitationRequest(request: Sanitation) {
    await axios.post("http://localhost:3001" + API_ROUTES.SANITATION, request);
}

/**
 * Generates the form for the Sanitation request page using the form builder and renders the confirm dialog box so users can confirm their selections
 * @constructor creates onSubmit function to handle submitting Sanitation request
 */
export default function SanitationRequestPage() {
    const onSubmit = useCallback((values: SanitationFormValues) => {
        const payload = buildSanitationPayload(values);
        submitSanitationRequest(payload);
    }, []);

    return (
        <div className="p-8 bg-white rounded max-w-xl mx-auto">
            <div className="flex items-center space-x-4">
                {/*<img*/}
                {/*    src="/BWH-logo.png"*/}
                {/*    alt="BWH logo"*/}
                {/*    className="w-20 h-auto"/>*/}
                <h1 className="text-2xl font-bold">Sanitation Request</h1>
            </div>

            <FormBuilder<SanitationFormValues>
                schema={sanitationSchema}
                defaultValues={sanitationDefaults}
                specificFields={sanitationFields}
                onSubmit={onSubmit}
                renderConfirmDialog={({ open, values, onConfirm, onCancel }) => {
                    if (!values) return null;
                    const payload = buildSanitationPayload(values);

                    return (
                        <ConfirmDialog
                            open={open}
                            selectedInterpreter={payload}
                            onConfirm={onConfirm}
                            onCancel={onCancel}
                        />
                    );
                }}
            />

        </div>
    );
}

