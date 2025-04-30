'use client';
import * as z from 'zod';
import { useCallback } from 'react';
import { FieldConfig, FormBuilder } from '@/components/formPackage/FormBuilder.tsx';
import type { MedicalEquipmentDelivery } from './FormInterfaces.ts';
import { commonSchema, commonDefaults } from '@/components/formPackage/CommonForm.tsx';
import ConfirmDialog from '@/components/formPackage/ConfirmDialog.tsx';
import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';

export const equipmentSchema = commonSchema.extend({
    equipment: z.string().min(1),
    quantity: z.string().min(1),
});

export type EquipmentFormValues = z.infer<typeof equipmentSchema>;
export const equipmentDefaults: Partial<EquipmentFormValues> = {
    ...commonDefaults,
    equipment: '',
    quantity: '',
};

export const equipmentFields: FieldConfig<EquipmentFormValues>[] = [
    {
        type: 'radio',
        name: 'equipment',
        label: 'Medical Equipment',
        options: [
            ['Defibrilator', 'Defibrilator'],
            ['AED', 'AED'],
            ['Crash Cart', 'Crash Cart'],
            ['Mobile Cat Scanner', 'Mobile Cat Scanner'],
            ['Respirator', 'Respirator'],
            ['Patient Monitor', 'Patient Monitor'],
            ['IV Line', 'IV Line'],
            ['Other', 'Other'],
        ],
    },
    { type: 'input', name: 'quantity', label: 'Quantity' },
];

function buildEquipmentPayload(values: EquipmentFormValues): MedicalEquipmentDelivery {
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
        equipment: values.equipment,
        quantity: values.quantity,
    };
}

export async function submitEquipmentRequest(request: MedicalEquipmentDelivery) {
    await axios.post(API_ROUTES.MEDICAL_EQUIPMENT_DELIVERY, request);
}

export default function EquipmentRequestPage() {
    const onSubmit = useCallback((values: EquipmentFormValues) => {
        const payload = buildEquipmentPayload(values);
        submitEquipmentRequest(payload);
    }, []);
    return (
        <div className="p-8 bg-white rounded max-w-xl mx-auto">
            <h1 className="text-2xl font-bold pt-3 text-primary text-center">Medical Equipment Request</h1>
            <FormBuilder<EquipmentFormValues>
                schema={equipmentSchema}
                defaultValues={equipmentDefaults}
                specificFields={equipmentFields}
                onSubmit={onSubmit}
                renderConfirmDialog={({ open, values, onConfirm, onCancel }) => {
                    if (!values) return null;
                    const payload = buildEquipmentPayload(values);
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
