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

export type CommonFormValues = z.infer<typeof commonSchema>;




export const CommonFields: FieldConfig<ServiceReq>[] = [
    { type: 'input',    name: 'employeeID',  label: 'Employee ID' },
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
    { type: 'input',    name: 'roomNum',      label: 'Room Number' },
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

    // { type: 'input',    name: 'requestTime',  label: 'Request Time' },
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
];