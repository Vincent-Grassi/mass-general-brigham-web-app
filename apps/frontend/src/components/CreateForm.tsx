'use client';
import React, { useState, useEffect } from 'react';
import {
    FormItem,
    FormLabel,
    FormControl,
    FormField,
    FormDescription,
    FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import {
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import axios from 'axios';
import { CommonFields } from '@/components/formPackage/CommonForm.tsx';
import { Form, FormProvider, useForm } from 'react-hook-form';
import { ServiceRequest } from '@/components/formPackage/FormInterfaces.ts';
import { useNavigate } from 'react-router-dom';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {API_ROUTES} from "common/src/constants.ts";

// for structirigg added fields
interface FieldData {
    type: string;
    name: string;
    label: string;
    options?: [string, string][]; // Only for radio buttons
}

interface FormData {
    formType: string; // users name it when pop up
    formFields: FieldData[];
}

const fieldFormSchema = z.object({
    input: z.string().min(1).optional(),
    textarea: z.string().min(1).optional(),
    checkbox: z.string().min(1).optional(),
    radio: z.string().min(1).optional(),
});
export type createFormValues = z.infer<typeof fieldFormSchema>;

const CreateForm: React.FC = () => {
    const methods = useForm<ServiceRequest>();
    const [formType, setFormType] = useState<string>(''); // Store form type
    const [fields, setFields] = useState<FieldData[]>([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const [newField, setNewField] = useState<string>('input');
    const [fieldLabel, setFieldLabel] = useState<string>('');
    const [currentRadioOption, setCurrentRadioOption] = useState<string>('');
    const [isModalOpen, setIsModalOpen] = useState(true); // Modal visibility state

    const addField = () => {
        const fieldName = fieldLabel.toLowerCase().replace(/\s+/g, '_');

        const field: FieldData = {
            type: newField,
            label: fieldLabel,
            name: fieldName,
        };

        if (newField === 'radio') {
            const options = currentRadioOption
                .split(',')
                .map((option) => option.trim())
                .filter(Boolean);
            field.options = options.map((opt) => [opt.toLowerCase(), opt]);
        }

        setFields([...fields, field]);
        setShowDropdown(false);
        resetFieldDetails();
    };

    const resetFieldDetails = () => {
        setFieldLabel('');
        setCurrentRadioOption('');
    };
    const navigate = useNavigate();
    const handleSubmit = async () => {
        const formData: FormData = {
            formType, // from user
            formFields: fields.map((field) => {
                const fieldData: FieldData = {
                    type: field.type,
                    name: field.name,
                    label: field.label,
                };
                if (field.options) {
                    fieldData.options = field.options; // for radio only
                }
                return fieldData;
            }),
        };

        try {
            await axios.post(API_ROUTES.FORM_CONSTRUCTOR, formData);
            console.log('Form data submitted:', formData);
            navigate('/service-request');
        } catch (error) {
            console.error('Error submitting form:', error);
        }
    };

    const handleModalSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formType.trim()) {
            setIsModalOpen(false);
        }
    };

    return (
        <div className="p-8 bg-white rounded-lg border border-gray-300 shadow-md max-w-xl mx-auto space-y-8">
            {isModalOpen && (
                <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>You are creating a new request type.</DialogTitle>
                        </DialogHeader>
                        <FormProvider {...methods}>
                            <FormItem>
                                <FormLabel>
                                    What would you like this request to be called?
                                </FormLabel>
                                <FormControl>
                                    <Input
                                        placeholder="Enter request name"
                                        value={formType}
                                        onChange={(e) => setFormType(e.target.value)}
                                    />
                                </FormControl>
                            </FormItem>
                            <DialogFooter>
                                <Button onClick={handleModalSubmit}>Submit</Button>
                            </DialogFooter>
                        </FormProvider>
                    </DialogContent>
                </Dialog>
            )}

            {!isModalOpen && (
                <>
                    <h1 className="text-2xl font-bold pt-3 text-primary text-center mb-2">
                        {formType} Request
                    </h1>
                    <p className="text-red-500 text-sm text-center mb-6">
                        This is just a preview. Please save the form to activate its use.
                    </p>
                </>
            )}

            <FormProvider {...methods}>
                {CommonFields.filter((field) => field.name !== 'comments').map((field, idx) => (
                    <React.Fragment key={idx}>
                        {field.type === 'custom' && field.render(methods)}
                        {field.type === 'textarea' && (
                            <div className="mb-6">
                                <FormField
                                    control={methods.control}
                                    name={field.name}
                                    render={({ field: fieldProps }) => (
                                        <FormItem>
                                            <FormLabel className="pb-1">{field.label}</FormLabel>
                                            <FormControl>
                                                <textarea
                                                    {...fieldProps}
                                                    placeholder={field.label}
                                                    className="w-full border rounded p-2"
                                                    value={String(fieldProps.value)}
                                                />
                                            </FormControl>
                                        </FormItem>
                                    )}
                                />
                            </div>
                        )}
                    </React.Fragment>
                ))}

                {/* rendering fields based  */}
                <div className="form-preview space-y-6">
                    {fields.map((field, idx) => (
                        <div key={idx} className="form-field">
                            <label className="block font-medium mb-2">{field.label}</label>
                            {field.type === 'input' && (
                                <Input placeholder={field.label} className="w-full" />
                            )}
                            {field.type === 'textarea' && (
                                <Textarea
                                    placeholder={field.label}
                                    className="resize-none w-full"
                                />
                            )}
                            {field.type === 'checkbox' && <Checkbox />}
                            {field.type === 'radio' && (
                                <RadioGroup className="flex flex-col space-y-2">
                                    {field.options!.map(([val, label], i) => (
                                        <div key={i} className="flex items-center space-x-2">
                                            <RadioGroupItem value={val} />
                                            <span>{label}</span>
                                        </div>
                                    ))}
                                </RadioGroup>
                            )}
                        </div>
                    ))}
                </div>

                {/* new field button */}
                <Dialog open={showDropdown} onOpenChange={setShowDropdown}>
                    <DialogTrigger asChild>
                        <Button onClick={() => setShowDropdown(true)}>+ New Field</Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Select Field Type</DialogTitle>
                        </DialogHeader>
                        <Select value={newField} onValueChange={setNewField}>
                            <SelectTrigger>
                                <SelectValue placeholder="Choose field type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="input">Text Input</SelectItem>
                                <SelectItem value="textarea">Textarea</SelectItem>
                                <SelectItem value="checkbox">Checkbox</SelectItem>
                                <SelectItem value="radio">Radio Buttons</SelectItem>
                            </SelectContent>
                        </Select>

                        {newField && (
                            <div>
                                <label>Field Label</label>
                                <Input
                                    value={fieldLabel}
                                    onChange={(e) => setFieldLabel(e.target.value)}
                                    placeholder="Enter field label"
                                />

                                {newField === 'radio' && (
                                    <div>
                                        <label>Radio Options (comma separated)</label>
                                        <Input
                                            value={currentRadioOption}
                                            onChange={(e) => setCurrentRadioOption(e.target.value)}
                                            placeholder="Option1, Option2, Option3"
                                        />
                                    </div>
                                )}
                            </div>
                        )}

                        <DialogFooter>
                            <Button onClick={addField}>OK</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                {/* had to hardcode after fields */}
                <div className="mt-6">
                    <FormField
                        control={methods.control}
                        name="comments"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Comments</FormLabel>
                                <FormControl>
                                    <Textarea {...field} className="w-full resize-none" />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                </div>

                <div className="mt-6">
                    <Button onClick={handleSubmit}>Save Form</Button>
                </div>
            </FormProvider>
        </div>
    );
};

export default CreateForm;
