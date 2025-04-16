'use client';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useEffect, useState } from 'react';
import * as z from 'zod';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
//import ConfirmDialog from '@/components/ConfirmDialog.tsx';

import { LocationDepartmentSelector } from '@/components/LocationDepartmentSelector.tsx';
import ConfirmDialog from '@/components/ConfirmDialog.tsx';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group.tsx';
import {
    checkEmployeeID,
    submitMaintenanceRequest,
    submitSecurityRequest,
} from '@/components/backend/langform.ts';

const formSchema = z.object({
    employeeID: z.string().min(1).optional(),
    priority: z.string(),
    department: z.string(),
    status: z.string().min(1),
    roomNum: z.string(),
    reason: z.string().min(1),
    comments: z.string().optional(),
    hospital: z.string().min(1),
    requestTime: z.string().min(1),
    category: z.string(),
});

export function MaintenanceForm() {
    const [submittedData, setSubmittedData] = useState<z.infer<typeof formSchema> | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [currentLocation, setCurrentLocation] = useState<string>('');
    const [currentDepartment, setCurrentDepartment] = useState<string>('');
    const handleDepartmentChange = (location: string, department: string) => {
        setCurrentLocation(location);
        setCurrentDepartment(department);
        form.setValue('hospital', location);
        form.setValue('department', department);
    };

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            employeeID: '',
            priority: '',
            department: '',
            roomNum: '',
            reason: '',
            comments: '',
            hospital: '',
            requestTime: '',
            category: '',
        },
    });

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

    function onSubmit(values: z.infer<typeof formSchema>) {
        setIsDialogOpen(true);
        try {
            console.log(values);
            setSubmittedData(values);
            submitMaintenanceRequest({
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
                reason: values.reason,
                category: values.category,
            });
            toast(
                <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
                    <code className="text-white">{JSON.stringify(values, null, 2)}</code>
                </pre>
            );
        } catch (error) {
            console.error('Form submission error', error);
            toast.error('Failed to submit the form. Please try again.');
        }
    }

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
        setIsDialogOpen(false);
    }

    return (
        <div className="bg-white rounded-xl shadow-xl p-8 pt-6 max-w-4xl mx-auto mt-8">
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-8 max-w-3xl mx-auto py-10"
                >
                    <div className="col-span-6">
                        <Label className="font-bold text-3xl mb-9">Maintenance Form</Label>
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
                    <div className="grid grid-cols-12 gap-4">
                        <div className="col-span-6">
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
                                                <p>
                                                    Selected Hospital: {currentLocation} Selected
                                                    Department: {currentDepartment}
                                                </p>
                                            </div>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </>
                        </div>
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
                        name="category"
                        render={({ field }) => (
                            <FormItem className="space-y-3">
                                <FormControl>
                                    <RadioGroup
                                        onValueChange={field.onChange}
                                        className="flex flex-col space-y-1"
                                    >
                                        <FormLabel>Repair Category</FormLabel>
                                        {[
                                            ["Custodial", "custodial"],
                                            ["Electrical", "electrical"],
                                            ["Furniture", "furniture"],
                                            ["HVAC", "hvac"],
                                            ["Painting", "painting"],
                                            ["Pest Control", "pest control"],
                                            ["Plumbing", "plumbing"],
                                            ["Safety", "safety"]
                                        ].map((option, index) => (
                                            <FormItem className="flex items-center space-x-3 space-y-0" key={index}>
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
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="reason"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Reason for Request</FormLabel>
                                <FormControl>
                                    <Input placeholder="" type="" {...field} />
                                </FormControl>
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
                                        placeholder="Room 305 TV stopped working"
                                        className="resize-none"
                                        {...field}
                                    />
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

//export default ConfirmDialog;
