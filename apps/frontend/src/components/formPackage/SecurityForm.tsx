'use client';
import * as z from 'zod';
import { useCallback } from 'react';
import { FieldConfig, FormBuilder } from '@/components/formPackage/FormBuilder.tsx';
import { Security } from './FormInterfaces.ts';
import { commonSchema, commonDefaults } from '@/components/formPackage/CommonForm.tsx';
import ConfirmDialog from '@/components/formPackage/ConfirmDialog.tsx';
import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';

// Security schema with specific fields
export const securitySchema = commonSchema.extend({
    asstNeeded: z.string().min(1),
    needMHP: z.boolean(),
});

// Combined schema with security and common fields
export type SecurityFormValues = z.infer<typeof securitySchema>;
export const securityDefaults: Partial<SecurityFormValues> = {
    ...commonDefaults,
    asstNeeded: '',
    needMHP: false,
};
// Specific fields regarding Security Form, uses FieldConfig to create the form elements
export const securityFields: FieldConfig<SecurityFormValues>[] = [
    {
        type: 'radio',
        name: 'asstNeeded',
        label: 'Assistance Needed',
        options: [
            ['Minimal', 'minimal'],
            ['Moderate', 'moderate'],
            ['Extensive', 'extensive'],
        ],
    },
    { type: 'checkbox', name: 'needMHP', label: 'Need MHP?' },
];

/**
 * Creates a payload that can be passed into ConfirmDialog and SubmitSecurityRequest
 * @param values zod schema that holds the form values
 */
function buildSecurityPayload(values: SecurityFormValues): Security {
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
        asstNeeded: values.asstNeeded,
        needMHP: values.needMHP,
    };
}

/**
 * Submits a security request with the form values
 * @param request is a Security interface that passes the values
 */
export async function submitSecurityRequest(request: Security) {
    await axios.post(API_ROUTES.SECURITY, request);
}

/**
 * Generates the form for the security request page using the form builder and renders the confirm dialog box so users can confirm their selections
 * @constructor creates onSubmit function to handle submitting security request
 */
export default function SecurityRequestPage() {
    const onSubmit = useCallback((values: SecurityFormValues) => {
        const payload = buildSecurityPayload(values);
        submitSecurityRequest(payload);
    }, []);

    return (
        <div className="p-8 bg-white rounded-lg border border-gray-300 shadow-md max-w-xl mx-auto">
            <h1 className="text-2xl font-bold pt-3 text-primary text-center">Security Request</h1>
            <FormBuilder<SecurityFormValues>
                schema={securitySchema}
                defaultValues={securityDefaults}
                specificFields={securityFields}
                onSubmit={onSubmit}
                renderConfirmDialog={({ open, values, onConfirm, onCancel }) => {
                    if (!values) return null;
                    const payload = buildSecurityPayload(values);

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
