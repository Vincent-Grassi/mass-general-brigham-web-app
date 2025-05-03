import React, { useState } from 'react';
import { Dialog, DialogTrigger, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FormItem, FormLabel, FormControl } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import axios from 'axios';

// sub strcuture for sending to backend
interface FieldData {
    type: string;
    name: string;
    label: string;
    options?: [string, string][];  // only for radio button
}

interface FormData {
    formType: string;  // users will name form
    formFields: FieldData[];
}

const CreateForm: React.FC = () => {
    const [formType, setFormType] = useState<string>('');
    const [fields, setFields] = useState<FieldData[]>([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const [newField, setNewField] = useState<string>('input');
    const [fieldLabel, setFieldLabel] = useState<string>('');
    const [currentRadioOption, setCurrentRadioOption] = useState<string>('');

    const addField = () => {
        const fieldName = fieldLabel.toLowerCase().replace(/\s+/g, '_');

        const field: FieldData = {
            type: newField,
            label: fieldLabel,
            name: fieldName,
        };

        if (newField === 'radio') {
            const options = currentRadioOption.split(',').map((option) => option.trim()).filter(Boolean);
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

    const handleSubmit = async () => {
        const formData: FormData = {
            formType,  // from user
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
            await axios.post('/api/form-constructors', formData);
            console.log('Form data submitted:', formData);
        } catch (error) {
            console.error('Error submitting form:', error);
        }
    };

    return (
        <div className="form-builder">
            {/* now user gives name for backend */}
            <div className="mb-4">
                <FormItem>
                    <FormLabel>Form Type Name</FormLabel>
                    <FormControl>
                        <Input
                            value={formType}
                            onChange={(e) => setFormType(e.target.value)}
                            placeholder="Enter the form type name"
                        />
                    </FormControl>
                </FormItem>
            </div>

            {/* rendering ui added fields */}
            <div className="form-preview">
                {fields.map((field, idx) => (
                    <div key={idx} className="form-field space-y-1">
                        <label className="block font-medium">{field.label}</label>
                        {field.type === 'input' && <Input placeholder={field.label} />}
                        {field.type === 'textarea' && (
                            <Textarea placeholder={field.label} className="resize-none" />
                        )}
                        {field.type === 'checkbox' && <Checkbox />}
                        {field.type === 'radio' && (
                            <RadioGroup className="flex flex-col space-y-1">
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

            {/* for specific field types */}
            <Dialog open={showDropdown} onOpenChange={setShowDropdown}>
                <DialogTrigger asChild>
                    <Button onClick={() => setShowDropdown(true)}>+</Button>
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
            <Button onClick={handleSubmit}>Save Form</Button>
        </div>
    );
};

export default CreateForm;



