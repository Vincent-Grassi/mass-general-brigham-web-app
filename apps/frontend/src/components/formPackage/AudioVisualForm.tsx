'use client';
import * as z from 'zod';
import { useCallback } from 'react';
import { FieldConfig, FormBuilder } from '@/components/formPackage/FormBuilder.tsx';
import { AudioVisualRequest } from './FormInterfaces.ts';
import { commonSchema, commonDefaults } from '@/components/formPackage/CommonForm.tsx';
import ConfirmDialog from '@/components/formPackage/ConfirmDialog.tsx';
import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';
import {
    securityDefaults,
    securityFields,
    SecurityFormValues,
    securitySchema,
} from '@/components/formPackage/SecurityForm.tsx';

export const audioVisualSchema = commonSchema.extend({
    type: z.string().min(1),
});

export type AudioVisualFormValues = z.infer<typeof audioVisualSchema>;
export const audioVisualDefaults: Partial<AudioVisualFormValues> = {
    ...commonDefaults,
    type: '',
};

export const audioVisualFields: FieldConfig<AudioVisualFormValues>[] = [
    { type: 'input', name: 'type', label: 'Request Type' },
];

function buildAudioVisualPayload(values: AudioVisualFormValues): AudioVisualRequest {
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
        type: values.type,
    };
}

export async function submitAudioVisualRequest(request: AudioVisualRequest) {
    await axios.post(API_ROUTES.AUDIO_VISUAL_REQUESTS, request);
}

export async function AudioVisualRequestPage() {
    const onSubmit = useCallback((values: AudioVisualFormValues) => {
        const payload = buildAudioVisualPayload(values);
        submitAudioVisualRequest(payload);
    }, []);

    return (
        <div className="p-8 bg-white rounded max-w-xl mx-auto">
            <h1 className="text-2xl font-bold pt-3">Audio Visual Request</h1>
            <FormBuilder<AudioVisualFormValues>
                schema={audioVisualSchema}
                defaultValues={audioVisualDefaults}
                specificFields={audioVisualFields}
                onSubmit={onSubmit}
                renderConfirmDialog={({ open, values, onConfirm, onCancel }) => {
                    if (!values) return null;
                    const payload = buildAudioVisualPayload(values);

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
