import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { API_ROUTES } from 'common/src/constants.ts';

interface ServiceReq {
    id: number;
    roomNum: number;
    requestTime: string;
    employeeID?: string;
}

interface LanguageInterpreter {
    patientName: string;
    language: string;
    department: string;
    roomNum: string;
    employeeID?: string;
    requestTime?: string;
    comment?: string;
}

interface ConfirmDialogProps {
    open: boolean;
    onConfirm: () => void;
    onCancel: () => void;
    selectedInterpreter: LanguageInterpreter | null;
}

export function ConfirmDialog({ open, onCancel, selectedInterpreter }: ConfirmDialogProps) {
    const navigate = useNavigate();
    const [languageInterpreter, setLanguageInterpreter] = useState<LanguageInterpreter[]>([]);

    useEffect((): void => {
        async function fetchLANG(): Promise<void> {
            try {
                const res = await axios.get(API_ROUTES.LANGUAGE_INTERPRETER);
                setLanguageInterpreter(res.data);
            } catch (error) {
                console.error('Error fetching PatientTransports:', error);
            }
        }
        fetchLANG();
    }, []);

    return (
        <AlertDialog
            open={open}
            onOpenChange={(state: boolean): false | void => !state && onCancel()}
        >
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Submission Confirmation</AlertDialogTitle>
                    <AlertDialogDescription>
                        {selectedInterpreter ? (
                            <div>
                                <div>{`Patient: ${selectedInterpreter.patientName}`}</div>
                                <div>{`Room: ${selectedInterpreter.roomNum}`}</div>
                                <div>{`Language: ${selectedInterpreter.language}`}</div>
                                <div>{`Request Time: ${selectedInterpreter.requestTime ?? ''}`}</div>
                            </div>
                        ) : (
                            <div>No data available</div>
                        )}
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={onCancel}>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={(): void => navigate('/submitted-requests')}>
                        Submit
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}

export default ConfirmDialog;
