'use client';
import * as z from 'zod';
import { useCallback } from 'react';
import { FieldConfig, FormBuilder } from '@/components/formPackage/FormBuilder.tsx';
import type { PatientTransport } from './FormInterfaces.ts';
import { commonSchema, commonDefaults } from '@/components/formPackage/CommonForm.tsx';
import ConfirmDialog from '@/components/formPackage/ConfirmDialog.tsx';
import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';
import {
    sanitationDefaults,
    sanitationFields,
    sanitationSchema,
} from '@/components/formPackage/SanitationForm.tsx';

export const transportSchema = commonSchema.extend({
    patient: z.string().min(1),
    vehicle: z.string().min(1),
});

export type TransportFormValues = z.infer<typeof transportSchema>;
export const transportDefaults: Partial<TransportFormValues> = {
    ...commonDefaults,
    patient: '',
    vehicle: '',
};

export const transportFields: FieldConfig<TransportFormValues>[] = [
    { type: 'input', name: 'vehicle', label: 'Vehicle Type' },
    { type: 'input', name: 'patient', label: 'Patient Name' },
];

function buildTransportPayload(values: TransportFormValues): PatientTransport {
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
        vehicle: values.vehicle,
    };
}

export async function submitTransportRequest(request: PatientTransport) {
    await axios.post(API_ROUTES.PATIENT_TRANSPORT, request);
}

export default function TransportRequestPage() {
    const onSubmit = useCallback((values: TransportFormValues) => {
        const payload = buildTransportPayload(values);
        submitTransportRequest(payload);
    }, []);

    return (
        <div className="p-8 bg-white rounded max-w-xl mx-auto">
            <div className="flex items-center space-x-4">
                <h1 className="text-2xl font-bold pt-3">Patient Transport Request</h1>
            </div>

            <FormBuilder<TransportFormValues>
                schema={transportSchema}
                defaultValues={transportDefaults}
                specificFields={transportFields}
                onSubmit={onSubmit}
                renderConfirmDialog={({ open, values, onConfirm, onCancel }) => {
                    if (!values) return null;
                    const payload = buildTransportPayload(values);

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
