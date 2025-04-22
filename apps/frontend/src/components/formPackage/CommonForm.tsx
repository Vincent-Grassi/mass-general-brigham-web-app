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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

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
    { type: 'input',    name: 'employeeID',  label: 'Employee ID' },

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

//     // Priority Field
//     {
//         type: 'radio',
//         name: 'priority',
//         label: 'Priority',
//         options: [
//             ['Low', 'Low'],
//             ['Medium', 'Medium'],
//             ['High', 'High'],
//             ['Emergency', 'Emergency'],
//         ],
//     },
//
//     // Status Field
//     {
//         type: 'radio',
//         name: 'status',
//         label: 'Status',
//         options: [
//             ['Unassigned', 'Unassigned'],
//             ['Assigned',   'Assigned'],
//             ['Working',    'Working'],
//             ['Done',       'Done'],
//         ],
//     },
// ];

//combined priority and status to be next to each other in a row side by side, so there isn't much white space
{
    type: 'custom',
    name: 'priority-and-status',
    render: (form) => (
        <div className="grid grid-cols-2 gap-6">
            {/*Priority Field*/}
            <FormField
                control={form.control}
                name={"priority"}
                render={({ field }) => (
                    <FormItem>
                        <FormLabel className="pb-1">Priority</FormLabel>
                        <FormControl>
                            <RadioGroup
                                onValueChange={field.onChange}
                                value={field.value}
                                className="flex flex-col space-y-1">
                                {['Low', 'Medium', 'High', 'Emergency'].map((val) => (
                                    <FormItem key={val} className="flex items-center space-x-3 space-y-0">
                                        <FormControl>
                                            <RadioGroupItem value={val} />
                                        </FormControl>
                                        <FormLabel className="font-normal">{val}</FormLabel>
                                    </FormItem>
                                ))}
                            </RadioGroup>
                        </FormControl>
                    </FormItem>
                )}
            />
            {/*Status Field*/}
            <FormField
                control={form.control}
                name={"status"}
                render={({ field }) => (
                    <FormItem>
                        <FormLabel className="pb-1">Status</FormLabel>
                        <FormControl>
                            <RadioGroup
                                onValueChange={field.onChange}
                                value={field.value}
                                className="flex flex-col space-y-1">
                                {['Unassigned', 'Assigned', 'Working', 'Done'].map((val) => (
                                    <FormItem key={val} className="flex items-center space-x-3 space-y-0">
                                        <FormControl>
                                            <RadioGroupItem value={val} />
                                        </FormControl>
                                        <FormLabel className="font-normal">{val}</FormLabel>
                                    </FormItem>
                                ))}
                            </RadioGroup>
                        </FormControl>
                    </FormItem>
                )}
            />
        </div>
    )
}
];
