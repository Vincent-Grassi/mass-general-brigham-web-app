'use client';
import {
    FormField,
    FormItem,
    FormLabel,
    FormControl,
} from '@/components/ui/form';
import { LocationDepartmentSelector } from '@/components/LocationDepartmentSelector';
import {FieldConfig} from "@/components/formPackage/FormBuilder.tsx";
import {ServiceReq} from "./FormInterfaces";
import { z } from 'zod';
import {DateTimePicker} from "@/components/formPackage/DateTimePicker.tsx";
import {EmployeeIDField} from "@/components/formPackage/EmployeeID.tsx";

// Common schema using shared values from service request to populate the form
export const commonSchema = z.object({
    employeeID:   z.string().min(1).optional(),
    priority:     z.string(),
    department:   z.string(),
    roomNum:      z.string(),
    requestTime:  z.date(),
    status:       z.string(),
    comments:     z.string().optional(),
    hospital:     z.string().min(1),
});

// Assigned default values to the form values to prevent errors on submission
export type CommonFormValues = z.infer<typeof commonSchema>;
export const commonDefaults: Partial<CommonFormValues> = {
    employeeID:  '',
    priority:    '',
    department:  '',
    roomNum:     '',
    requestTime: new Date(),
    status:      '',
    comments:    '',
    hospital:    '',
};

// Creates the different FieldConfigs based on the type of form field, name, and label
export const CommonFields: FieldConfig<ServiceReq>[] = [
    // Employee ID's Field
    { type: 'custom',   name: 'employeeID',  render: () => <EmployeeIDField />,},

    // Priority Field
    {
        type: 'radio',
        name: 'priority',
        label: 'Priority',
        options: [
            ['Low', 'Low'],
            ['Medium', 'Medium'],
            ['High', 'High'],
            ['Emergency', 'Emergency'],
        ],
    },

    // Department Field
    {
        type: 'custom',
        name: 'department',

        render: (form) => (
            <FormField
                control={form.control}
                name="department"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Directory</FormLabel>
                        <FormControl>
                            <LocationDepartmentSelector
                                onChange={(hosp, dept) => {
                                    form.setValue('hospital', hosp);
                                    form.setValue('department', dept);
                                }}
                            />
                        </FormControl>
                    </FormItem>
                )}
            />
        ),
    },

    // Hospital Field
    {
        type: 'custom',
        name: 'hospital',
        render: (form) => (
            <FormField
                control={form.control}
                name="hospital"
                render={({ field }) => <input type="hidden" {...field} />}
            />
        ),
    },

    // Room Number Field
    { type: 'input',    name: 'roomNum',      label: 'Room Number' },

    // Request Time Field
    {
        type: 'custom',
        name: 'requestTime',
        render: (form) => (
            <FormField
                control={form.control}
                name="requestTime"
                render={({field}) => (
                    <FormItem>
                        <FormLabel>Request Time</FormLabel>
                        <FormControl>
                            <DateTimePicker
                                value={field.value}
                                onChange={field.onChange}
                            />
                        </FormControl>
                    </FormItem>
                )}
            />
        ),
    },

    // Status Field
    {
        type: 'radio',
        name: 'status',
        label: 'Status',
        options: [
            ['Unassigned', 'Unassigned'],
            ['Assigned',   'Assigned'],
            ['Working',    'Working'],
            ['Done',       'Done'],
        ],
    },
    { type: 'textarea',    name: 'comments',      label: 'Comments' },
];