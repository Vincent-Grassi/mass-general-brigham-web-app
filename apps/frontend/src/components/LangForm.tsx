'use client';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {useEffect, useState} from 'react';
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
import ConfirmDialog from "@/components/ConfirmDialog.tsx";

import {submitServiceReq} from "./backend/langform.ts";
import {checkEmployeeID} from "./backend/langform.ts";

const formSchema = z.object({
    // employeeName: z.string().min(1).optional(),
    employeeID: z.string().min(1).optional(),
    patientName: z.string().min(1),
    language: z.string().min(1),
    department: z.string().min(1),
    roomNum: z.string().min(1),
    requestTime: z.string().min(1).optional(),
    comment: z.string().optional(),
    priority: z.string().min(1),
    status: z.string().min(1),
});


export default function LangForm() {
    const [submittedData, setSubmittedData] = useState<z.infer<typeof formSchema> | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
    });

    const watchemployeeID = form.watch('employeeID');
    const [valid, setValid] = useState<boolean>(false);

    useEffect(() =>{
        const validate = async () =>{
            if(watchemployeeID){
                try {
                    const result = await checkEmployeeID({employeeID:watchemployeeID})
                    console.log("result",result)
                    if (!result.data)
                        setValid(false);
                    else setValid(true);
                }
                catch {
                    console.log("not found");
                }

            }
        }
        validate();
    },[watchemployeeID])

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
            // submitlangintRequest({
            //     employeeID: values.employeeID,
            //     patientName:values.patientName,
            //     language: values.language,
            //     department: values.department,
            //     roomNum: Number(values.roomNum),
            //     requestTime: new Date(values.requestTime ?? ''),
            //     comment: values.comment
            //
            // })

            submitServiceReq({
                serviceReq: {
                    employeeID: values.employeeID,
                    roomNum: Number(values.roomNum),
                    requestTime: new Date(values.requestTime ?? ''),
                    comments: values.comment ?? '',
                    priority: values.priority,
                    status: values.status,
                },
                patient: values.patientName,
                language: values.language,
            });
            console.log("submit")
        } catch (error) {
            console.error('Form submission error', error);
            toast.error('Failed to submit the form. Please try again.');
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
                        {/*<div className="col-span-6">*/}
                        {/*    <FormField*/}
                        {/*        control={form.control}*/}
                        {/*        name="name_6330091027"*/}
                        {/*        render={({ field }) => (*/}
                        {/*            <FormItem>*/}
                        {/*                <FormLabel>Employee Name</FormLabel>*/}
                        {/*                <FormControl>*/}
                        {/*                    <Input placeholder="" type="" {...field} />*/}
                        {/*                </FormControl>*/}

                        {/*                <FormMessage />*/}
                        {/*            </FormItem>*/}
                        {/*        )}*/}
                        {/*    />*/}
                        {/*</div>*/}

                        <div className="col-span-6">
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
                        name="patientName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Patient Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="" type="" {...field} />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="language"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Language Needed</FormLabel>
                                <FormControl>
                                    <Input placeholder="" type="text" {...field} />
                                </FormControl>

                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <div className="grid grid-cols-12 gap-4">
                        <div className="col-span-6">
                            <FormField
                                control={form.control}
                                name="department"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Department</FormLabel>
                                        <FormControl>
                                            <Input placeholder="" type="" {...field} />
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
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

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-12 gap-4">
                        <div className="col-span-6">
                            <FormField
                                control={form.control}
                                name="status"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Status:</FormLabel>
                                        <FormControl>
                                            <Input placeholder="" type="" {...field} />
                                        </FormControl>

                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                        <div className="col-span-6">
                            <FormField
                                control={form.control}
                                name="priority"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Priority:</FormLabel>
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
                        name="comment"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Additional Comments</FormLabel>
                                <FormControl>
                                    <Textarea
                                        placeholder="patient speaks multiple languages: ..."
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