'use client';
import * as z from 'zod';
import { useCallback } from 'react';
import { FieldConfig, FormBuilder } from '@/components/formPackage/FormBuilder.tsx';
import { AudioVisualRequest } from './FormInterfaces.ts';
import { commonSchema, commonDefaults } from '@/components/formPackage/CommonForm.tsx';
import ConfirmDialog from '@/components/formPackage/ConfirmDialog.tsx';
import { API_ROUTES } from 'common/src/constants.ts';
import axios from 'axios';

export const audioVisualSchema = commonSchema.extend({
    type: z.string().min(1),
});

export type AudioVisualFormValues = z.infer<typeof audioVisualSchema>;
export const audieVisualDefaults: Partial<AudioVisualFormValues> = {
    ...commonDefaults,
    type: '',
};
