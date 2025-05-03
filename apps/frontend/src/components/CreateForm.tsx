import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogTrigger, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import axios from 'axios';

// this is how we structure the data
interface FieldData {
    type: string;
    name: string;
    label: string;
    options?: [string, string][];  // radio buttons only
}

interface FormData {
    formType: string;  // for name of form which users will be able to enter eventually
    formFields: FieldData[];
}

const CreateForm: React.FC = () => {
    const [fields, setFields] = useState<FieldData[]>([]);
    const [showDropdown, setShowDropdown] = useState(false);
    const [newField, setNewField] = useState<string>('input');
    const [fieldLabel, setFieldLabel] = useState<string>('');
    const [currentRadioOption, setCurrentRadioOption] = useState<string>('');

    // handling field adds
    const addField = () => {
        const fieldName = fieldLabel.toLowerCase().replace(/\s+/g, '_'); // Automatically generate a name based on label

        const field: FieldData = {
            type: newField,
            label: fieldLabel,
            name: fieldName, // Assigning the 'name' field
        };

        if (newField === 'radio') {
            // comma separated list
            const options = currentRadioOption.split(',').map((option) => option.trim()).filter(Boolean);
            // will format comma separated list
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

    // structuring to send to backend
    const handleSubmit = async () => {
        const formData: FormData = {
            formType: 'will make this so users can enter form type name',  // will give users option to give name
            formFields: fields.map((field) => {
                const fieldData: FieldData = {
                    type: field.type,
                    name: field.name,
                    label: field.label,
                };
                if (field.options) {
                    fieldData.options = field.options; // only if radio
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
            <div className="form-preview">
                {fields.map((field, index) => (
                    <div key={index} className="form-field">
                        {field.type === 'input' && <Input placeholder={field.label} />}
                        {field.type === 'checkbox' && (
                            <div>
                                <label>
                                    <input type="checkbox" />
                                    {field.label}
                                </label>
                            </div>
                        )}
                        {field.type === 'textarea' && <textarea placeholder={field.label}></textarea>}
                        {field.type === 'radio' && (
                            <div>
                                <p>{field.label}</p>
                                {field.options?.map(([value, label], i) => (
                                    <div key={i}>
                                        <input type="radio" name={field.label} value={value} />
                                        <label>{label}</label>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>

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

                    {/*  */}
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

