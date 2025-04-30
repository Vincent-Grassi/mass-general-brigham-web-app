'use client';
import * as z from 'zod';
import { useCallback } from 'react';
import { FieldConfig, FormBuilder } from '@/components/formPackage/FormBuilder.tsx';
import type { Maintenance } from './FormInterfaces.ts';
import { commonSchema, commonDefaults } from '@/components/formPackage/CommonForm.tsx';
import ConfirmDialog from '@/components/formPackage/ConfirmDialog.tsx';
import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';

// Maintenance schema with specific fields
export const maintenanceSchema = commonSchema.extend({
    reason: z.string().min(1),
    category: z.string().min(1),
});

// Combined schema with Maintenance and common fields
export type MaintenanceFormValues = z.infer<typeof maintenanceSchema>;
export const maintenanceDefaults: Partial<MaintenanceFormValues> = {
    ...commonDefaults,
    reason: '',
    category: '',
};

// Specific fields regarding Maintenance Form, uses FieldConfig to create the form elements
export const maintenanceFields: FieldConfig<MaintenanceFormValues>[] = [
    { type: 'input', name: 'reason', label: 'Reason' },
    {
        type: 'radio',
        name: 'category',
        label: 'Maintenance Category',
        options: [
            ['Custodial', 'Custodial'],
            ['Electrical', 'Electrical'],
            ['Furniture', 'Furniture'],
            ['HVAC', 'HVAC'],
            ['Painting', 'Painting'],
            ['Pest Control', 'Pest Control'],
            ['Plumbing', 'Plumbing'],
            ['Safety', 'Safety'],
        ],
    },
];

/**
 * Creates a payload that can be passed into ConfirmDialog and SubmitMaintenanceRequest
 * @param values zod schema that holds the form values
 */
function buildMaintenancePayload(values: MaintenanceFormValues): Maintenance {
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
        reason: values.reason,
        category: values.category,
    };
}

/**
 * Submits a Maintenance request with the form values
 * @param request is a Maintenance interface that passes the values
 */
export async function submitMaintenanceRequest(request: Maintenance) {
    await axios.post(API_ROUTES.MAINTENANCE, request);
}

/**
 * Generates the form for the Maintenance request page using the form builder and renders the confirm dialog box so users can confirm their selections
 * @constructor creates onSubmit function to handle submitting Maintenance request
 */
export default function MaintenanceRequestPage() {
    const onSubmit = useCallback((values: MaintenanceFormValues) => {
        const payload = buildMaintenancePayload(values);
        submitMaintenanceRequest(payload);
    }, []);

    return (
        <div className="p-8 bg-white rounded-lg border border-gray-300 shadow-md max-w-xl mx-auto">
            <h1 className="text-2xl font-bold pt-3 text-primary text-center">Maintenance Request</h1>
            <FormBuilder<MaintenanceFormValues>
                schema={maintenanceSchema}
                defaultValues={maintenanceDefaults}
                specificFields={maintenanceFields}
                onSubmit={onSubmit}
                renderConfirmDialog={({ open, values, onConfirm, onCancel }) => {
                    if (!values) return null;
                    const payload = buildMaintenancePayload(values);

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
