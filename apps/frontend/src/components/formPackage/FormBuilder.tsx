'use client';
import React from 'react';
import {
    useForm,
    UseFormReturn,
    DefaultValues,
    FieldValues,
    Path,
} from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { ZodSchema } from 'zod';

import {
    Form,
    FormField,
    FormItem,
    FormLabel,
    FormControl,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import {CommonFields} from "@/components/formPackage/CommonForm.tsx";
import CreateForm from "@/components/CreateForm.tsx";

// FieldConfig holds the different type of form data: field type, name, html element
export type FieldConfig<T extends FieldValues> =
|    { type: 'input'; name: Path<T>; label: string; inputProps?: React.InputHTMLAttributes<HTMLInputElement>}
|    { type: 'textarea'; name: Path<T>; label: string; textAreaProps?: React.InputHTMLAttributes<HTMLTextAreaElement>}
|    { type: 'radio'; name: Path<T>; label: string; options: [string, string][]}
|    { type: 'checkbox'; name:Path<T>; label: string }
|    { type: 'custom'; name: Path<T>; render: (form: UseFormReturn<T>) => React.ReactNode};


// FormBuilderProps holds the data about the form's schema, the default values, specific fields being created, useStates for the Confirm Dialog function
export interface FormBuilderProps<T extends FieldValues> {
    schema: ZodSchema<T>;
    defaultValues: DefaultValues<T>;
    specificFields: FieldConfig<T>[];
    onSubmit: (values: T) => void;
    renderConfirmDialog?: (ctx: {
        open: boolean;
        values: T | null;
        onConfirm: () => void;
        onCancel:  () => void;
    }) => React.ReactNode;
}

/**
 * Creates forms based on a specific data and information on how to display the form fields to input the data
 * @param schema is the structure of data entries the form is filling
 * @param defaultValues are blank values given to the schema fields to prevent errors
 * @param specificFields instructions on specific FieldConfigs to be made that very from form to from
 * @param onSubmit react event handler passed through so it can be accessed by individual forms
 * @param renderConfirmDialog is used to set the useStates of the confirm dialog
 * @constructor FormBuilderProps<T> that creates a form
 */
export function FormBuilder<T extends FieldValues>({schema, defaultValues, specificFields, onSubmit, renderConfirmDialog} : FormBuilderProps<T>) {

    // Stores form data in useForm
    const form = useForm<T>({resolver: zodResolver(schema), defaultValues,});

    // Creates an array of FieldConfigs with CommonFields populating first and the specific fields and then comments
    const combinedFields = React.useMemo(() => {
        const commons = CommonFields.slice()
        const [comments] = commons.splice(7, 6) // Removes comments which is the eigth element in Common form
        return [
            ...commons,
            ...specificFields,
            comments,
        ] as FieldConfig<T>[]
    }, [specificFields]);


    // UseStates for Confirmation box
    const [dialogue, setDialogue] = React.useState<T | null>(null);
    const [open, setOpen]   = React.useState(false);

    // Handles submitting the form
    const handleSubmit = (values: T) => {
        console.log('🔔 FormBuilder.handleSubmit got values:', values);
        if (renderConfirmDialog) {
            setDialogue(values);
            setOpen(true);
        } else {
            onSubmit(values);
        }
    };

    // Handles confirm button in confirmation box
    const handleConfirm = () => {
        if (dialogue !== null) {
            onSubmit(dialogue);
            setDialogue(null);
            setOpen(false);
        }
    };

    // handles cancel button in confirmation box
    const handleCancel = () => {
        setDialogue(null);
        setOpen(false);
    };

    // Return form elements, uses case statements and FieldConfig type to create specific elements
    return (
        <>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8 max-w-3xl mx-auto py-10">
                    {combinedFields.map((f) => {
                        if (f.type === 'custom') {
                            return <React.Fragment key={f.name}>{f.render(form)}</React.Fragment>;
                        }
                        return (
                            <FormField
                                key={f.name}
                                control={form.control}
                                name={f.name}
                                render={({field}) => {
                                    switch (f.type) {
                                        case 'input':
                                            return (
                                                <FormItem>
                                                    <FormLabel>{f.label}</FormLabel>
                                                    <FormControl>
                                                        <Input {...field} {...f.inputProps} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            );

                                        case 'textarea':
                                            return (
                                                <FormItem>
                                                    <FormLabel>{f.label}</FormLabel>
                                                    <FormControl>
                                                        <Textarea {...field} {...f.textAreaProps} className="resize-none"/>
                                                    </FormControl>
                                                </FormItem>
                                            );
                                        case 'radio':
                                            return (
                                                <FormItem>
                                                    <FormLabel className="pb-1">{f.label}</FormLabel>
                                                    <FormControl>
                                                        <RadioGroup
                                                            onValueChange={field.onChange}
                                                            value={field.value}
                                                            className={
                                                            f.name === 'category'
                                                                ? 'grid grid-cols-2 gap-x-6 gap-y-3'
                                                                : f.name === 'sanitationType'
                                                                    ? 'grid grid-cols-2 gap-x-6 gap-y-3'
                                                                    : 'flex flex-col space-y-1'
                                                                }>
                                                            {f.options.map(([label, val]) => (
                                                                <FormItem
                                                                    key={val}
                                                                    className="flex items-center space-x-3 space-y-0"
                                                                >
                                                                    <FormControl>
                                                                        <RadioGroupItem value={val}/>
                                                                    </FormControl>
                                                                    <FormLabel className="font-normal">{label}</FormLabel>
                                                                </FormItem>
                                                            ))}
                                                        </RadioGroup>
                                                    </FormControl>
                                                </FormItem>
                                            );

                                        case 'checkbox':
                                            return (
                                                <FormItem
                                                    className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                                                    <FormControl>
                                                        <Checkbox
                                                            checked={field.value}
                                                            onCheckedChange={field.onChange}
                                                        />
                                                    </FormControl>
                                                    <FormLabel className="font-normal">{f.label}</FormLabel>
                                                </FormItem>
                                            );

                                        default:
                                            return <></>;
                                    }
                                }}

                            />
                        );
                    })}
                    <CreateForm/>
                    <Button type="submit">Submit</Button>
                </form>

            </Form>
            {renderConfirmDialog?.({
                open,
                values:    dialogue,
                onConfirm: handleConfirm,
                onCancel:  handleCancel,
            })}
        </>

    );

}