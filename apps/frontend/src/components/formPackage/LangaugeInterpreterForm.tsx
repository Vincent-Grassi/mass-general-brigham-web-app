'use client';
import * as z from 'zod';
import { useCallback } from 'react';
import { FieldConfig, FormBuilder } from '@/components/formPackage/FormBuilder.tsx';
import type { LanguageInterpreter } from './FormInterfaces.ts';
import { commonSchema, commonDefaults } from '@/components/formPackage/CommonForm.tsx';
import ConfirmDialog from '@/components/formPackage/ConfirmDialog.tsx';
import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';

// Langauge Interpreter schema with specific fields
export const languageInterpreterSchema = commonSchema.extend({
    patient: z.string().min(1),
    language: z.string().min(1),
});

// Combined schema with Language Interpreter and common fields
export type LanguageInterpreterFormValues = z.infer<typeof languageInterpreterSchema>;
export const languageInterpreterDefaults: Partial<LanguageInterpreterFormValues> = {
    ...commonDefaults,
    patient: '',
    language: '',
};
// Specific fields regarding Language Interpreter Form, uses FieldConfig to create the form elements
export const languageInterpreterFields: FieldConfig<LanguageInterpreterFormValues>[] = [
    { type: 'input', name: 'patient', label: 'Patient' },
    { type: 'input', name: 'language', label: 'Language' },
];

/**
 * Creates a payload that can be passed into ConfirmDialog and SubmitLanguageInterpreter
 * @param values zod schema that holds the form values
 */
function buildLanguageInterpreterPayload(
    values: LanguageInterpreterFormValues
): LanguageInterpreter {
    return {
        serviceReq: {
            roomNum: values.roomNum,
            employeeID: values.employeeID,
            requestTime: new Date(values.requestTime),
            comments: values.comments,
            priority: values.priority,
            status: values.status,
            department: values.department,
            hospital: values.hospital,
            assigneeID: values.assigneeID,
        },
        patient: values.patient,
        language: values.language,
    };
}

/**
 * Submits a Language Interpreter request with the form values
 * @param request is a LanguageInterpreter interface that passes the values
 */
export async function submitLanguageInterpreterRequest(request: LanguageInterpreter) {
    await axios.post(API_ROUTES.LANGUAGE_INTERPRETER, request);
}

/**
 * Generates the form for the Language Interpreter request page using the form builder and renders the confirm dialog box so users can confirm their selections
 * @constructor creates onSubmit function to handle submitting Language Interpreter request
 */
export default function LanguageInterpreterRequestPage() {
    const onSubmit = useCallback((values: LanguageInterpreterFormValues) => {
        const payload = buildLanguageInterpreterPayload(values);
        submitLanguageInterpreterRequest(payload);
    }, []);

    return (
        <div className="p-8 bg-white rounded-lg border border-gray-300 shadow-md max-w-xl mx-auto">
            <h1 className="text-2xl font-bold pt-3 text-primary text-center">Language Interpreter Request</h1>
            <FormBuilder<LanguageInterpreterFormValues>
                schema={languageInterpreterSchema}
                defaultValues={languageInterpreterDefaults}
                specificFields={languageInterpreterFields}
                onSubmit={onSubmit}
                renderConfirmDialog={({ open, values, onConfirm, onCancel }) => {
                    if (!values) return null;
                    const payload = buildLanguageInterpreterPayload(values);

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
