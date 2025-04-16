'use client';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';

import SanitationConfirmDialog from "@/components/SanitationConfirmDialog.tsx";
import {submitSanitationRequest, checkEmployeeID} from "./backend/langform.ts";
import { LocationDepartmentSelector } from "@/components/LocationDepartmentSelector.tsx"; // adjust the import path
import { Label } from "@/components/ui/label";
import ConfirmDialog from "@/components/ConfirmDialog";

const formSchema = z.object({
    employeeID: z.string().min(1).optional(),
    priority: z.string(),
    department: z.string(),
    roomNum: z.string(),
    sanitationType: z.string(),
    description: z.string().min(1),
    requestTime: z.string().min(1),
    status: z.string(),
    comments: z.string().optional(),
    hospital: z.string().min(1),
});

export default function MyForm() {
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            employeeID: "",
            priority: "",
            department: "",
            sanitationType: "",
            description: "",
            requestTime: "",
            status: "",
            comments: "",
            hospital: ""
        }
    })
    const [submittedData, setSubmittedData] = useState<z.infer<typeof formSchema> | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [currentLocation, setCurrentLocation] = useState<string>('');
    const [currentDepartment, setCurrentDepartment] = useState<string>('');
    const handleDepartmentChange = (location: string, department: string) => {
        setCurrentLocation(location);
        setCurrentDepartment(department);
        form.setValue('hospital', location);
        form.setValue('department', department);
    };

    const watchemployeeID = form.watch('employeeID');
    const [valid, setValid] = useState<boolean>(false);

    useEffect(() => {
        const validate = async () => {
            if (watchemployeeID) {
                try {
                    const result = await checkEmployeeID({ employeeID: watchemployeeID });
                    console.log('result', result);
                    if (!result.data) setValid(false);
                    else setValid(true);
                } catch {
                    console.log('not found');
                }

            }
        };
        validate();
    }, [watchemployeeID]);

    function handleConfirm() {
        try {
            setSubmittedData(submittedData);
            toast(
                <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
                    <code className="text-white">{JSON.stringify(submittedData, null, 2)}</code>
                </pre>
            );
        } catch (error) {
            console.error('Form submission error', error);
            toast.error('Failed to submit the form. Please try again.');
        }
    }
    function handleCancel() {
        setIsDialogOpen(false); // Close the dialog without submitting
    }

    function onSubmit(values: z.infer<typeof formSchema>) {
        setIsDialogOpen(true);
        try {
            console.log(values);
            setSubmittedData(values);
            toast(
                <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
                    <code className="text-white">{JSON.stringify(values, null, 2)}</code>
                </pre>
            );

            submitSanitationRequest({
                serviceReq: {
                    employeeID: values.employeeID,
                    roomNum: Number(values.roomNum),
                    requestTime: new Date(values.requestTime ?? ''),
                    comments: values.comments,
                    status: values.status,
                    priority: values.priority,
                    department: values.department,
                    hospital: values.hospital,
                },
                sanitationType: values.sanitationType,
                description: values.description,
            });
            console.log('submit');
        } catch (error) {
            console.error('Form submission error', error);
            toast.error('Failed to submit the form. Please try again.');
        }
    }

    return (
        <div className="bg-white rounded-xl shadow-xl p-8 pt-6 max-w-4xl mx-auto mt-8">
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-8 max-w-3xl mx-auto py-10"
                >
                    <div className="grid grid-cols-12 gap-4">

                        <div className="col-span-6">
                            <Label className="font-bold text-3xl mb-9">Sanitation Form</Label>
                            <FormField
                                control={form.control}
                                name="employeeID"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Employee ID {valid ? ' ✅' : ' ❌'}</FormLabel>
                                        <FormControl>
                                            <Input placeholder="" type="" {...field} />
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                    </div>

                    <FormField
                        control={form.control}
                        name="priority"
                        render={({ field }) => (
                            <FormItem className="space-y-3">
                                <FormLabel>Priority</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                        onValueChange={field.onChange}
                                        className="flex flex-col space-y-1"
                                    >
                                        {[
                                            ["Low", "Low"],
                                            ["Medium", "Medium"],
                                            ["High", "High"],
                                            ["Emergency", "Emergency"]
                                        ].map((option, index) => (
                                            <FormItem
                                                className="flex items-center space-x-3 space-y-0"
                                                key={index}
                                            >
                                                <FormControl>
                                                    <RadioGroupItem value={option[1]} />
                                                </FormControl>
                                                <FormLabel className="font-normal">
                                                    {option[0]}
                                                </FormLabel>
                                            </FormItem>
                                        ))}
                                    </RadioGroup>
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <>
                        <FormField
                            control={form.control}
                            name="hospital"
                            render={({ field }) => <input type="hidden" {...field} />}
                        />
                        <FormField
                            control={form.control}
                            name="department"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Directory</FormLabel>
                                    <div>
                                        <LocationDepartmentSelector
                                            onChange={handleDepartmentChange}
                                        />
                                    </div>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </>

                    <div className="grid grid-cols-12 gap-4">
                        <div className="col-span-6">
                            <FormField
                                control={form.control}
                                name="roomNum"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Room Number:</FormLabel>
                                        <FormControl>
                                            <Input placeholder="" type="" {...field} />
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>

                    <FormField
                        control={form.control}
                        name="requestTime"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Schedule ahead? Enter appointment date and time.</FormLabel>
                                <FormControl>
                                    <Input placeholder="3/3/2025, 3:00 PM" type="text" {...field} />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="sanitationType"
                        render={({ field }) => (
                            <FormItem className="space-y-3">
                                <FormLabel>Sanitation Service Required:</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                        onValueChange={field.onChange}
                                        className="flex flex-col space-y-1"
                                    >
                                        {[
                                            ["Routine Room Clean", "room-clean"],
                                            ["Surface Disinfection", "disinfection"],
                                            ["Biohazard Removal", "human-waste"],
                                            ["Trash Removal", "trash-removal"],
                                            ["General Cleanup", "general-cleanup"]
                                        ].map((option, index) => (
                                            <FormItem
                                                className="flex items-center space-x-3 space-y-0"
                                                key={index}
                                            >
                                                <FormControl>
                                                    <RadioGroupItem value={option[1]} />
                                                </FormControl>
                                                <FormLabel className="font-normal">
                                                    {option[0]}
                                                </FormLabel>
                                            </FormItem>
                                        ))}
                                    </RadioGroup>
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Please provide any further situation details:</FormLabel>
                                <FormControl>
                                    <Textarea placeholder="" className="resize-none" {...field} />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="requestTime"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>
                                    Schedule ahead? Enter appointment date and time.
                                </FormLabel>
                                <FormControl>
                                    <Input placeholder="3/3/2025, 3:00 PM" type="text" {...field} />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="status"
                        render={({ field }) => (
                            <FormItem className="space-y-3">
                                <FormLabel>Status</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                        onValueChange={field.onChange}
                                        className="flex flex-col space-y-1"
                                    >
                                        {[
                                            ["Unassigned", "Unassigned"],
                                            ["Assigned", "Assigned"],
                                            ["Working", "Working"],
                                            ["Done", "Done"]
                                        ].map((option, index) => (
                                            <FormItem
                                                className="flex items-center space-x-3 space-y-0"
                                                key={index}
                                            >
                                                <FormControl>
                                                    <RadioGroupItem value={option[1]} />
                                                </FormControl>
                                                <FormLabel className="font-normal">
                                                    {option[0]}
                                                </FormLabel>
                                            </FormItem>
                                        ))}
                                    </RadioGroup>
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />


                    <FormField
                        control={form.control}
                        name="comments"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Additional Comments</FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder=""
                                        className="resize-none"
                                        {...field}
                                    />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="submit">Submit</Button>
                </form>
            </Form>

            {submittedData && (
                <div className="mt-8 p-4 bg-slate-200">
                    <h2 className="text-xl font-bold">Submitted Data:</h2>
                    <pre className="mt-2 p-4 bg-slate-950 text-white">
                            <code>{JSON.stringify(submittedData, null, 2)}</code>
                        </pre>
                </div>
            )}

            <ConfirmDialog
                open={isDialogOpen}
                onConfirm={handleConfirm}
                onCancel={handleCancel}
                selectedInterpreter={submittedData}
            />
        </div>
    );
}