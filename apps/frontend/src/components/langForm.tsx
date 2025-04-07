'use client';
import{ toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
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
import ConfirmDialog from './ConfirmDialog';

const formSchema = z.object({
    name_6330091027: z.string().min(1).optional(),
    name_9018497195: z.string().min(1),
    name_8799614775: z.string().min(1).optional(),
    name_5748201446: z.string().min(1),
    name_8854679637: z.string().min(1),
    name_2128898926: z.string().min(1),
    name_0803774476: z.string().min(1).optional(),
    name_7258240188: z.string(),
});


export default function LangForm() {
    const [submittedData, setSubmittedData] = useState<z.infer<typeof formSchema> | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        setSubmittedData(values);
        setIsDialogOpen(true); // Open the confirmation dialog
    }

    function handleConfirm() {
        try {
            // Proceed with form submission
            console.log(submittedData);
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
        setIsDialogOpen(false); // Close the dialog after confirmation
    }

    function handleCancel() {
        setIsDialogOpen(false); // Close the dialog without submitting
    }

    /* function onSubmit(values: z.infer<typeof formSchema>) {
        try {
            console.log(values);
            setSubmittedData(values);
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
    */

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
                                name="name_6330091027"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Employee Name</FormLabel>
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
                                name="name_9018497195"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Employee ID</FormLabel>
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
                        name="name_8799614775"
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
                        name="name_5748201446"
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
                                name="name_8854679637"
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
                                name="name_2128898926"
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
                        name="name_0803774476"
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
                        name="name_7258240188"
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
            />
        </div>
    );
}