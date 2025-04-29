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
import {EmployeeIDField} from "@/components/formPackage/EmployeeID.tsx";
import { EmployeeDropDown} from "@/components/formPackage/EmployeeDropDown.tsx";
import React from "react";
import {UseFormReturn} from "react-hook-form";

// Common schema using shared values from service request to populate the form
export const commonSchema = z.object({
    employeeID:   z.string().min(1).optional(),
    priority:     z.string(),
    department:   z.string(),
    roomNum:      z.string(),
    requestTime:  z.date(),
    status:       z.string(),
    assigneeID:     z.string().nullable(),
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
    assigneeID:   null,
    comments:    '',
    hospital:    '',
};

function AssigneeField({ form }: { form: UseFormReturn<ServiceReq> }) {
    const status = form.watch("status")

    React.useEffect(() => {
        if (status === "Unassigned") {
            form.setValue("assigneeID", null)
        }
    }, [status, form])

    if (status === "Unassigned" || status === "") return null

    return (
        <FormField control={form.control} name="assigneeID"
                   render={({ field }) => (
                       <FormItem>
                           <FormLabel>Assigned Employee</FormLabel>
                           <FormControl>
                               <EmployeeDropDown
                                   value={field.value}
                                   onChange={(id) => field.onChange(id ?? "")}
                               />
                           </FormControl>
                       </FormItem>
                   )}
        />
    )
}

// Creates the different FieldConfigs based on the type of form field, name, and label
export const CommonFields: FieldConfig<ServiceReq>[] = [
    // Employee ID's Field
    { type: 'custom',   name: 'employeeID',  render: () => <EmployeeIDField />,},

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
                        <FormLabel className="pb-1">Directory</FormLabel>
                        <FormControl>
                            <LocationDepartmentSelector
                                onChange={(hosp, dept, roomNum) => {
                                    form.setValue('hospital', hosp);
                                    form.setValue('department', dept);
                                    form.setValue('roomNum', roomNum);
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
    { type: 'custom',    name: 'roomNum',      render: (form) => (
            <FormField
                control={form.control}
                name="roomNum"
                render={({ field }) => <input type="hidden" {...field} />}
            />
        ),
    },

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

//combined priority and status to be next to each other in a row side by side, so there isn't much white space
    {
        type: 'custom',
        name: 'priority',
        render: (form
        ) => (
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
                                    className="flex flex-col">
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
                                    className="flex flex-col">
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
    },

    // {type: 'custom',       name: 'assigneeID',   render: (form) => (
    //         <FormField
    //             control={form.control}
    //             name="assigneeID"
    //             render={({ field }) => (
    //                 <FormItem>
    //                     <FormLabel className="pb-1">Assigned Employee</FormLabel>
    //                     <FormControl>
    //                         <EmployeeDropDown
    //                             value={field.value}
    //                             defaultValue={""}
    //                             onChange={(employeeID) => {
    //                                 console.log("Selected EmployeeID:", employeeID);
    //                                 field.onChange(employeeID ?? "");
    //                             }}
    //                         />
    //                     </FormControl>
    //                 </FormItem>
    //             )}
    //         />
    //     )},

    {
        type: "custom",
        name: "assigneeID",
        render: (form) => <AssigneeField form={form} />
    },

    { type: 'textarea',    name: 'comments',      label: 'Comments' }
];