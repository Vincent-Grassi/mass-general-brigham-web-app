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

import {LocationDepartmentSelector} from "@/components/LocationDepartmentSelector.tsx";
import ConfirmDialog from "@/components/ConfirmDialog.tsx";
import {RadioGroup, RadioGroupItem} from "@/components/ui/radio-group.tsx";



const formSchema = z.object({
    employeeID: z.string().min(1).optional(),
    priority: z.string(),
    department: z.string(),
    status: z.string().min(1),
    roomNum: z.string().optional(),
    reason: z.string().min(1),
    comment: z.string().optional(),
    hospital: z.string().min(1)
});


export function MaintenanceForm() {
    const [submittedData, setSubmittedData] = useState<z.infer<typeof formSchema> | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [currentLocation, setCurrentLocation] = useState<string>('');
    const [currentDepartment, setCurrentDepartment] = useState<string>("");
    const handleDepartmentChange = (location: string, department: string) => {
        setCurrentLocation(location);
        setCurrentDepartment(department);
    };

    const form = useForm < z.infer < typeof formSchema >> ({
        resolver: zodResolver(formSchema),
        defaultValues: {
            employeeID: "",
            priority: "",
            department: "",
            roomNum: "",
            reason: "",
            comment: "",
            hospital: ""

        }
    })

    const watchemployeeID = form.watch('employeeID');
    const [valid, setValid] = useState<boolean>(false);


    function onSubmit(values: z.infer < typeof formSchema > ) {
        try {
            console.log(values);
            setIsDialogOpen(true);
            toast(
                <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
          <code className="text-white">{JSON.stringify(values, null, 2)}</code>
        </pre>
            );
        } catch (error) {
            console.error("Form submission error", error);
            toast.error("Failed to submit the form. Please try again.");
        }
    }

    return (
        <div>
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-8 max-w-3xl mx-auto py-10"
                >
                    <div className="grid grid-cols-12 gap-4">
                        <div className="col-span-6">
                            <FormField
                                control={form.control}
                                name="employeeID"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Employee ID</FormLabel>
                                        <FormControl>
                                            <Input placeholder="" type="" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-12 gap-4">
                        <div className="col-span-6">
                            <>
                                <FormField
                                    control={form.control}
                                    name="hospital"
                                    render={({ field }) => (
                                        <input type="hidden" {...field} />
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="department"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Directory</FormLabel>
                                            <div>
                                                <LocationDepartmentSelector onChange={handleDepartmentChange} />
                                                <p>
                                                    Selected Hospital: {currentLocation} Selected Department: {currentDepartment}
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
                                            ["Low", "low"],
                                            ["Medium", "medium"],
                                            ["High", "high"],
                                            ["Emergency", "emergency"]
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
                                            ["Unassigned", "unassigned"],
                                            ["Assigned", "assigned"],
                                            ["Working", "working"],
                                            ["Done", "done"]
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

                                <FormMessage />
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
                    <div className="grid w-full max-w-sm items-center gap-1.5">
                        <Label htmlFor="picture">Picture</Label>
                        <Input id="picture" type="file" />
                    </div>

                    <FormField
                        control={form.control}
                        name="comment"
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


        </div>
    );
}

//export default ConfirmDialog;